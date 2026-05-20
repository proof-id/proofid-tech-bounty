(function initLoginPage(global) {
  var formUtils = global.ProofIDFormUtils;
  var adapter = global.ProofIDSDKAdapter;
  var form = formUtils.getRequiredElement("#login-form");
  var button = formUtils.getRequiredElement("#login-submit");
  var status = formUtils.getRequiredElement("#login-status");

  form.addEventListener("submit", function handleSubmit(event) {
    event.preventDefault();

    if (!formUtils.requireValidForm(form, status)) {
      return;
    }

    var payload = formUtils.serializeForm(form);
    formUtils.setLoading(button, true, "Signing in...");
    formUtils.setStatus(status, "Checking your ProofID credentials...");

    adapter
      .login(payload)
      .then(function handleResult(result) {
        if (!result.ok) {
          formUtils.setStatus(status, result.error.message, "error");
          return;
        }

        var data = formUtils.maskResponseForDisplay(result.data);
        formUtils.setStatus(
          status,
          "Signed in as " + (data.email || payload.email) + ".",
          "success",
        );
        form.reset();
      })
      .catch(function handleUnexpected(error) {
        formUtils.setStatus(status, error.message || "Login failed.", "error");
      })
      .finally(function resetLoading() {
        formUtils.setLoading(button, false);
      });
  });
})(window);
