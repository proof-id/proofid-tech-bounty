const registrationForm = document.querySelector("#registration-form");
const registrationResult = document.querySelector("#registration-result");

function showRegistrationResult(value) {
  registrationResult.textContent =
    typeof value === "string" ? value : JSON.stringify(value, null, 2);
}

registrationForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const submitButton = registrationForm.querySelector("button");
  const formData = new FormData(registrationForm);

  submitButton.disabled = true;
  showRegistrationResult("Creating account...");

  try {
    const result = await window.ProofIdExampleClient.register({
      displayName: String(formData.get("displayName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      password: String(formData.get("password") || ""),
    });

    showRegistrationResult(result || "Registration completed.");
  } catch (error) {
    showRegistrationResult(error instanceof Error ? error.message : String(error));
  } finally {
    submitButton.disabled = false;
  }
});
