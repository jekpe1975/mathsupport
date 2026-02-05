const VALID_USERNAME = "ajpancakes";
const VALID_PASSWORD = "JohnEkpen";
const VALID_SSO_CODE = "8175";

function showError(message) {
  const errorElement = document.getElementById("error-message");
  errorElement.textContent = message;
  setTimeout(() => {
    errorElement.textContent = "";
  }, 3000);
}

function showSSO() {
  document.getElementById("regular-login").style.display = "none";
  document.getElementById("sso-login").style.display = "block";
}

function showRegular() {
  document.getElementById("sso-login").style.display = "none";
  document.getElementById("regular-login").style.display = "block";
}

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (username === "" || password === "") {
    showError("Please enter both username and password");
    return;
  }

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    localStorage.setItem("mti_bp_authenticated", "true");
    openAboutBlank();
  } else {
    showError("Invalid username or password");
  }
}

function ssoLogin() {
  const ssoCode = document.getElementById("sso-code").value.trim();

  if (ssoCode === "") {
    showError("Please enter SSO code");
    return;
  }

  if (ssoCode === VALID_SSO_CODE) {
    localStorage.setItem("mti_bp_authenticated", "true");
    openAboutBlank();
  } else {
    showError("Invalid SSO code");
  }
}

function openAboutBlank() {
  const popup = window.open("about:blank", "_blank");
  if (!popup || popup.closed) {
    showError("Please allow popups for this site");
    return;
  }

  const doc = popup.document;
  const iframe = doc.createElement("iframe");
  const style = iframe.style;
  const link = doc.createElement("link");

  doc.title = "MTI BP";
  link.rel = "icon";
  link.href = window.location.origin + "/favicon.png";

  iframe.src = window.location.origin + "/home";
  style.position = "fixed";
  style.top = style.bottom = style.left = style.right = 0;
  style.border = style.outline = "none";
  style.width = style.height = "100%";

  doc.head.appendChild(link);
  doc.body.appendChild(iframe);

  const script = doc.createElement("script");
  script.textContent = `
    window.onbeforeunload = function (event) {
      const confirmationMessage = 'Leave Site?';
      (event || window.event).returnValue = confirmationMessage;
      return confirmationMessage;
    };
  `;
  doc.head.appendChild(script);

  window.location.href = "https://classroom.google.com";
}

document.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    const ssoLogin = document.getElementById("sso-login");
    if (ssoLogin.style.display === "none") {
      login();
    } else {
      ssoLogin();
    }
  }
});
