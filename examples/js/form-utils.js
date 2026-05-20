(function exposeFormUtils(global) {
  function getRequiredElement(selector) {
    var element = document.querySelector(selector);
    if (!element) {
      throw new Error("Missing required element: " + selector);
    }
    return element;
  }

  function serializeForm(form) {
    var data = new FormData(form);
    var payload = {};

    data.forEach(function assignValue(value, key) {
      payload[key] = value;
    });

    Array.prototype.forEach.call(form.querySelectorAll("input[type='checkbox']"), function assignCheckbox(input) {
      payload[input.name] = input.checked;
    });

    return payload;
  }

  function setStatus(element, message, state) {
    element.textContent = message || "";
    if (state) {
      element.dataset.state = state;
    } else {
      delete element.dataset.state;
    }
  }

  function setLoading(button, isLoading, label) {
    if (!button.dataset.defaultLabel) {
      button.dataset.defaultLabel = button.textContent;
    }

    button.disabled = isLoading;
    button.textContent = isLoading ? label : button.dataset.defaultLabel;
  }

  function requireValidForm(form, statusElement) {
    if (form.checkValidity()) {
      return true;
    }

    var firstInvalid = form.querySelector(":invalid");
    if (firstInvalid) {
      firstInvalid.focus();
    }
    setStatus(statusElement, "Please complete the required fields.", "error");
    return false;
  }

  function maskResponseForDisplay(response) {
    var clone = JSON.parse(JSON.stringify(response || {}));

    ["token", "accessToken", "refreshToken", "password"].forEach(function redact(key) {
      if (clone[key]) {
        clone[key] = "[redacted]";
      }
    });

    return clone;
  }

  global.ProofIDFormUtils = {
    getRequiredElement: getRequiredElement,
    maskResponseForDisplay: maskResponseForDisplay,
    requireValidForm: requireValidForm,
    serializeForm: serializeForm,
    setLoading: setLoading,
    setStatus: setStatus,
  };
})(window);
