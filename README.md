# Infosecurity Magazine – Static Clone Assignment

> 📌 This project was completed as a **practical assignment for [Nothreat.io](https://nothreat.io/)**.  
> It demonstrates the ability to clone a website statically and extend it with a simulated authentication flow using only frontend technologies.

---


## 📌 Overview
This project is a **static clone** of [Infosecurity Magazine](https://www.infosecurity-magazine.com/) created as part of a coding assignment.For the full original assignment text, see **[ASSIGNMENT.md](ASSIGNMENT.md)**.
The original site was cloned using [**HTTrack**](https://www.httrack.com/), and then the source was **modified and extended** with custom JavaScript logic to simulate authentication flow.

All pages are static (`HTML`, `CSS`, `JS`) — no backend or database integration.

---

## ✨ Features

- **Static Website Clone**
  - Replicated layout and navigation of the original Infosecurity Magazine site.
  - First-level menu links (`Home`, `News`, `Features`, `Webinars`, etc.) route to corresponding static pages.

- **Authentication Flow (Simulated)**
  - Implemented via two custom scripts:
    - `_common/main.js`
    - `_common/authService.js`
  - **Mock users**:
    - `authService.js` contains an in-memory JavaScript array of user objects:
      ```js
      const users = [
        { username: "admin", password: "admin" } // default test user
      ];
      ```
    - This list can be **extended** with more test users if needed:
      ```js
      users.push({ username: "john", password: "doe123" });
      ```
  - **Login behavior**:
    - If provided credentials match a user in the array → login succeeds → redirect to **Dashboard**.
    - Otherwise → shows **"Login failed"** message.

- **Extra Functionality**
  - **Dynamic login button**:
    - If user is authenticated → transforms into an **account button**, displays the username, and redirects to the dashboard.
    - If user is not authenticated → works as a regular **Login** link.
  - **Sign out support**:
    - Available on the **Dashboard** page.
    - Clears `localStorage` and redirects back to the login page.

---

## 🔧 Tech Stack

- [**HTTrack**](https://www.httrack.com/) → initial static site clone.
- **HTML5 / CSS3 / JavaScript (ES6)** → static site structure and interactivity.
- **jQuery** → simplified DOM manipulation and event handling.
- **LocalStorage** → simulates session/token storage.
- **Mock Users Array** → in `authService.js` to emulate a user database.

---

## 🚀 Running Locally

1. Clone or download this repository.
2. Open the project root folder.
3. Double-click **`index.html`** to open it in your browser.
---

