(function initProofIdClient(global) {
  function getSdk() {
    return global.ProofID || global.ProofId || global.proofid;
  }

  function requireSdk() {
    const sdk = getSdk();

    if (!sdk) {
      throw new Error(
        "ProofID SDK was not found. Load the current ProofID browser SDK before this example script."
      );
    }

    return sdk;
  }

  async function register({ displayName, email, password }) {
    const sdk = requireSdk();

    if (typeof sdk.register === "function") {
      return sdk.register({ displayName, email, password });
    }

    if (sdk.auth && typeof sdk.auth.register === "function") {
      return sdk.auth.register({ displayName, email, password });
    }

    throw new Error("Loaded ProofID SDK does not expose a register method.");
  }

  async function login({ email, password }) {
    const sdk = requireSdk();

    if (typeof sdk.login === "function") {
      return sdk.login({ email, password });
    }

    if (sdk.auth && typeof sdk.auth.login === "function") {
      return sdk.auth.login({ email, password });
    }

    throw new Error("Loaded ProofID SDK does not expose a login method.");
  }

  global.ProofIdExampleClient = {
    login,
    register,
  };
})(window);
