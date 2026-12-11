const VALID_USER = "choriqulov_09";
const VALID_PASS = "Allisher2009";
const SESSION_KEY = "sdu_portal_auth";

const loginView = document.getElementById("login-view");
const portalView = document.getElementById("portal-view");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePwBtn = document.getElementById("toggle-password");
const logoutBtn = document.getElementById("logout-btn");
const printLetterBtn = document.getElementById("print-letter-btn");
const navItems = document.querySelectorAll(".nav-item");
const tabPanels = document.querySelectorAll(".tab-panel");
const jumpButtons = document.querySelectorAll("[data-jump]");

function showPortal() {
  loginView.hidden = true;
  portalView.hidden = false;
  loginError.hidden = true;
}

function showLogin() {
  portalView.hidden = true;
  loginView.hidden = false;
  passwordInput.value = "";
}

function switchTab(tabName) {
  navItems.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
}

togglePwBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePwBtn.textContent = isPassword ? "Hide" : "Show";
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = usernameInput.value.trim();
  const pass = passwordInput.value;

  if (user === VALID_USER && pass === VALID_PASS) {
    sessionStorage.setItem(SESSION_KEY, "1");
    showPortal();
    switchTab("overview");
  } else {
    loginError.hidden = false;
  }
});

logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem(SESSION_KEY);
  showLogin();
});

navItems.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

jumpButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.jump));
});

printLetterBtn.addEventListener("click", () => {
  window.print();
});

if (sessionStorage.getItem(SESSION_KEY) === "1") {
  showPortal();
} else {
  showLogin();
}
