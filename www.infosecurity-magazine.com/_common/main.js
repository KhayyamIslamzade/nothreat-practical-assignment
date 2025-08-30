$(document).ready(function () {
  // storageService.js
  const storageService = {
    set(key, value) {
      // store objects as JSON
      if (typeof value === "object") {
        localStorage.setItem(key, JSON.stringify(value));
      } else {
        localStorage.setItem(key, value);
      }
    },

    get(key) {
      const value = localStorage.getItem(key);
      try {
        return JSON.parse(value); // try parse if JSON
      } catch {
        return value; // return as string if not JSON
      }
    },

    remove(key) {
      localStorage.removeItem(key);
    },

    clear() {
      localStorage.clear();
    },
  };

  const isAuthenticated = () => !!storageService.get("token");

  const checkLoginButton = () => {
    const loginButton = $("#loginButton");
    loginButton.attr("href", "#");
    
    if (isAuthenticated()) {
      const username = storageService.get("username");
      loginButton.text(username);
    } else {
      loginButton.text("Log in");
    }
  };

  $("#loginForm").on("submit", function (e) {
    e.preventDefault(); // stop page reload

    // Get values of inputs whose IDs end with txtLoginEmail and txtLoginPassword
    const username = $(this).find('[id$="txtLoginUsername"]').val();
    const password = $(this).find('[id$="txtLoginPassword"]').val();

    let validationMessageBlock = $(this).find('[id$="validationMessage"]');

    authService
      .login(username, password)
      .then((response) => {
        window.location.href = "dashboard.html";

        storageService.set("username", username);
        storageService.set("token", response.token);
      })
      .catch((error) => {
        validationMessageBlock.text(error.message);
      });
  });

  $("#loginButton").on("click", function (e) {
    e.preventDefault(); 

    const dashboard_page = $(this).data("dashboard-page");
    const login_page = $(this).data("login-page");

    if (isAuthenticated()) {
      window.location.href = dashboard_page;
    } else {
      window.location.href = login_page;
    }
  });

  $("#logoutButton").on("click", function (e) {
    e.preventDefault(); 
    
    const login_page = $(this).data("login-page");
    storageService.clear();

    window.location.href = login_page;
  });

  checkLoginButton();
});
