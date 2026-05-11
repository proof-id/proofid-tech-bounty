const loginForm = document.querySelector("#login-form");
const loginResult = document.querySelector("#login-result");

function showLoginResult(value) {
  loginResult.textContent =
    typeof value === "string" ? value : JSON.stringify(value, null, 2);
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const submitButton = loginForm.querySelector("button");
  const formData = new FormData(loginForm);

  submitButton.disabled = true;
  showLoginResult("Signing in...");

  try {
    const result = await window.ProofIdExampleClient.login({
      email: String(formData.get("email") || "").trim(),
      password: String(formData.get("password") || ""),
    });

    showLoginResult(result || "Login completed.");
  } catch (error) {
    showLoginResult(error instanceof Error ? error.message : String(error));
  } finally {
    submitButton.disabled = false;
  }
});
