(function installMockProofID(global) {
  var params = new URLSearchParams(global.location.search);
  if (params.get("mock") !== "1") {
    return;
  }

  var storageKey = "proofid-example-users";

  function readUsers() {
    try {
      return JSON.parse(global.localStorage.getItem(storageKey) || "{}");
    } catch (error) {
      return {};
    }
  }

  function writeUsers(users) {
    global.localStorage.setItem(storageKey, JSON.stringify(users));
  }

  function createToken(email) {
    return "mock-token-" + btoa(email).replace(/=+$/, "");
  }

  global.ProofID = {
    register: function register(payload) {
      var users = readUsers();
      var email = String(payload.email || "").toLowerCase();

      if (!email || !payload.password) {
        return Promise.reject(new Error("Email and password are required."));
      }

      if (users[email]) {
        return Promise.reject(new Error("An account already exists for this email."));
      }

      users[email] = {
        email: email,
        name: payload.name,
        phone: payload.phone,
        password: payload.password,
        createdAt: new Date().toISOString(),
      };
      writeUsers(users);

      return Promise.resolve({
        id: "mock-user-" + Object.keys(users).length,
        email: email,
        name: payload.name,
      });
    },

    login: function login(payload) {
      var users = readUsers();
      var email = String(payload.email || "").toLowerCase();
      var user = users[email];

      if (!user || user.password !== payload.password) {
        return Promise.reject(new Error("Invalid email or password."));
      }

      return Promise.resolve({
        email: email,
        name: user.name,
        token: createToken(email),
        remember: Boolean(payload.remember),
      });
    },
  };
})(window);
