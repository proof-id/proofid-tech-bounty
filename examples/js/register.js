(function initRegisterPage(global) {
  var formUtils = global.ProofIDFormUtils;
  var adapter = global.ProofIDSDKAdapter;
  var form = formUtils.getRequiredElement("#register-form");
  var button = formUtils.getRequiredElement("#register-submit");
  var status = formUtils.getRequiredElement("#register-status");

  form.addEventListener("submit", function handleSubmit(event) {
    event.preventDefault();

    if (!formUtils.requireValidForm(form, status)) {
      return;
    }

    var payload = formUtils.serializeForm(form);
    formUtils.setLoading(button, true, "Registering...");
    formUtils.setStatus(status, "Creating your ProofID account...");

    adapter
      .register(payload)
      .then(function handleResult(result) {
        if (!result.ok) {
          formUtils.setStatus(status, result.error.message, "error");
          return;
        }

        var data = formUtils.maskResponseForDisplay(result.data);
        formUtils.setStatus(
          status,
          "Registration complete for " + (data.email || payload.email) + ".",
          "success",
        );
        form.reset();
      })
      .catch(function handleUnexpected(error) {
        formUtils.setStatus(status, error.message || "Registration failed.", "error");
      })
      .finally(function resetLoading() {
        formUtils.setLoading(button, false);
      });
  });
})(window);
