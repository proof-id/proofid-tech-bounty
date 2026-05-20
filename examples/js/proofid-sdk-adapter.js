(function exposeProofIDAdapter(global) {
  var methodCandidates = {
    login: [
      "login",
      "signIn",
      "auth.login",
      "auth.signIn",
      "identity.login",
      "identity.signIn",
    ],
    register: [
      "register",
      "signUp",
      "createUser",
      "auth.register",
      "auth.signUp",
      "identity.register",
      "identity.createUser",
    ],
  };

  function findSDK() {
    return global.ProofID || global.ProofId || global.proofid || null;
  }

  function getNestedValue(target, path) {
    return path.split(".").reduce(function getValue(current, key) {
      return current && current[key];
    }, target);
  }

  function findMethod(client, operation) {
    var candidates = methodCandidates[operation] || [];

    for (var index = 0; index < candidates.length; index += 1) {
      var path = candidates[index];
      var method = getNestedValue(client, path);
      if (typeof method === "function") {
        return {
          method: method,
          owner: path.indexOf(".") === -1 ? client : getNestedValue(client, path.split(".").slice(0, -1).join(".")),
          path: path,
        };
      }
    }

    return null;
  }

  function normalizeSuccess(operation, response, methodPath) {
    return {
      ok: true,
      operation: operation,
      method: methodPath,
      data: response || {},
    };
  }

  function normalizeError(operation, error) {
    return {
      ok: false,
      operation: operation,
      error: {
        code: error && error.code ? error.code : "PROOFID_OPERATION_FAILED",
        message: error && error.message ? error.message : "ProofID request failed.",
      },
    };
  }

  function callOperation(operation, payload) {
    var client = findSDK();
    if (!client) {
      return Promise.resolve({
        ok: false,
        operation: operation,
        error: {
          code: "PROOFID_SDK_MISSING",
          message: "ProofID browser SDK was not found on window.",
        },
      });
    }

    var match = findMethod(client, operation);
    if (!match) {
      return Promise.resolve({
        ok: false,
        operation: operation,
        error: {
          code: "PROOFID_METHOD_MISSING",
          message: "ProofID SDK does not expose a supported " + operation + " method.",
        },
      });
    }

    return Promise.resolve()
      .then(function runMethod() {
        return match.method.call(match.owner || client, payload);
      })
      .then(function handleSuccess(response) {
        return normalizeSuccess(operation, response, match.path);
      })
      .catch(function handleError(error) {
        return normalizeError(operation, error);
      });
  }

  global.ProofIDSDKAdapter = {
    login: function login(payload) {
      return callOperation("login", payload);
    },
    register: function register(payload) {
      return callOperation("register", payload);
    },
  };
})(window);
