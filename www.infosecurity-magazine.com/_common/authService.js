// authService.js
const users = [
  {
    username: "admin",
    password: "admin",
  },
];

const authService = {
  login(username, password) {
    return new Promise((resolve, reject) => {
      // simulate network delay
      setTimeout(() => {

        const isValid = users.some(
          (e) => e.username === username && e.password === password
        );

        if (isValid) {
          resolve({
            success: true,
            message: "Login success",
            token: "fake-jwt-token-12345", // dummy token
          });
        } else {
          reject({
            success: false,
            message: "Login failed",
          });
        }
      }, 100); 
    });
  },
};
