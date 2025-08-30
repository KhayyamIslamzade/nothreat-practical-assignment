window.isFlyoutMenu = false;
window.isFlyoutOpen = false;
window.tabbableElements = 'select, input, textarea, button, a, iframe';

window.activeMegaDropdown = undefined;

$(function () {
    $('table').wrap('<div class="table-wrapper"></div>');

    $.get(window.location.protocol + '//' + window.location.host + '/account-buttons/?time=' + new Date().getTime(), function (data) {


        $('.sec-menu').html(data.ButtonsHtml);
        $('.pullout-menu').append(data.ButtonsHtml);

        if (data.GAEvents.length > 0) {
            for (var i = 0; i < data.GAEvents.length; i++) {
                ga('send', 'event', data.GAEvents[i].EventCategory, data.GAEvents[i].EventAction, data.GAEvents[i].EventLabel);
            }
        }

    }).fail(function () {
        console.error('Unaable to retrieve account buttons');
    });

    $.get(window.location.protocol + '//' + window.location.host + '/nav/mobile/', function (data) {
        $('#mobile-links').html(data);
    }).fail(function () {
        console.error('Unaable to retrieve mobile navigation');
    });

    window.googletag = window.googletag || { cmd: [] };



    $('li:has(".mega-drop") > button').on('click', function () {
        var selectedDropdown = $('.mega-drop', $(this).parent()).attr('id');

        if (selectedDropdown != activeMegaDropdown) {
            if ($('#' + selectedDropdown).text() == '') {
                $.get($(this).attr('data-href'), function (data) {
                    $('#' + selectedDropdown).html(data);
                    openMegaDrop(selectedDropdown);
                });
            } else {
                openMegaDrop(selectedDropdown);
            }
        } else {
            closeMegaDrop(selectedDropdown);
        }
    });

    $('.pullout-open').on('click', function () {
        openFlyout();
    });

    $('.pullout-close').on('click', function () {
        closeFlyout();
    });

    $('.pullout-overlay').on('click', function () { closeFlyout() });
});

$(window).on('resize', _.debounce(function () {
    if ($('nav').css('display') == 'block') {
        if (isFlyoutOpen) {
            closeFlyout();
        }
        isFlyoutMenu = false;
    }
}, 300));

openFlyout = function () {
    $('.pullout-menu').addClass('open').attr('aria-hidden', false);

    $(tabbableElements).attr('tabindex', -1);
    $(tabbableElements, $('.pullout-menu')).attr('tabindex', null);

    $('.pullout-menu').siblings().each(function () {
        if ($(this).attr('aria-hidden'))
            $(this).attr('data-aria-hidden', $(this).attr('aria-hidden'));

        $(this).attr('aria-hidden', true);
    });

    $('.pullout-open,.pullout-close').attr('aria-expanded', true);
    $('.pullout-close').attr('tabindex', 0).focus();

    isFlyoutOpen = true;
}

closeFlyout = function () {
    $('.pullout-menu').removeClass('open').attr('aria-hidden', true);

    $(tabbableElements).attr('tabindex', null);
    $(tabbableElements, $('.pullout-menu')).attr('tabindex', -1);

    $('.pullout-menu').siblings().each(function () {
        if ($(this).attr('data-aria-hidden'))
            $(this).attr('aria-hidden', $(this).attr('data-aria-hidden')).attr('data-aria-hidden', null);
        else
            $(this).attr('aria-hidden', null);
    });

    $('.pullout-open,.pullout-close').attr('aria-expanded', false);
    $('.pullout-open').focus();

    isFlyoutOpen = false;
}

openMegaDrop = function (dropdownId) {
    //console.log('Open', dropdownId);

    if (activeMegaDropdown !== undefined) {
        closeMegaDrop(activeMegaDropdown);
    }

    $('[aria-controls="' + dropdownId + '"]')
        .addClass('active')
        .attr('aria-expanded', true);

    activeMegaDropdown = dropdownId;

    $(tabbableElements).bind('focus', megaDropFocusOutside);
}

closeMegaDrop = function (dropdownId) {
    //console.log('Open', dropdownId);

    $('[aria-controls="' + dropdownId + '"]').removeClass('active').attr('aria-expanded', false);
    activeMegaDropdown = undefined;

    $(tabbableElements).unbind('focus', megaDropFocusOutside);
}

megaDropFocusOutside = function () {
    if ($(this).parents('#' + activeMegaDropdown).length == 0 && $(this).attr('aria-controls') !== activeMegaDropdown) {
        closeMegaDrop(activeMegaDropdown);
    }
}

saveResponse = function (answerId, input, radio) {
    if (radio) {
        var label = document.querySelector('label[for=' + input.id + ']');
    } else {
        var label = input;
    }
    label.className = 'selected';


    $.get('/homepage-feature/?param=' + answerId, function (data) {
        $('#feature-panel').html(data);
    });
};

equalHeights = function () {
    console.warn('Deprecated', equalHeights);
};

moveToAnchor = function (anchor) {
    var anchorPosition = $(anchor).offset().top;

    if ($(document).width() < 760) {
        var offset = $('header').outerHeight() + 16;
        anchorPosition = anchorPosition - offset;
    }

    $('html, body').animate({ scrollTop: anchorPosition }, { duration: 1 });
};

scrollToTop = function () {
    $('html, body').animate({ scrollTop: 0 }, { duration: 750, easing: 'swing' });
};

highlightNavigation = function (classToHighlight) {
    var links = $('.nav-bar-link');

    for (var i = 0; i < links.length; i++) {
        var link = $(links[i]);

        if (link.hasClass(classToHighlight)) {
            link.addClass('nav-highlight');
        }
    }
};