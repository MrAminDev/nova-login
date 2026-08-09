const shell = document.getElementById("authShell");
const switchBtn = document.getElementById("switchBtn");
const bottomSwitch = document.getElementById("bottomSwitch");
const heroTitle = document.getElementById("heroTitle");
const heroText = document.getElementById("heroText");
const switchLabel = document.getElementById("switchLabel");
const modeLabel = document.getElementById("modeLabel");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const submitText = document.getElementById("submitText");
const bottomQuestion = document.getElementById("bottomQuestion");
const signupOnly = document.querySelector(".signup-only");
const forgot = document.getElementById("forgot");
const form = document.getElementById("authForm");
const eye = document.getElementById("eye");
const password = document.getElementById("password");

let signup = false;

function setMode(next) {
  signup = next;
  shell.classList.toggle("signup-mode", signup);
  shell.classList.toggle("login-mode", !signup);
  signupOnly.classList.toggle("hidden", !signup);

  if (signup) {
    modeLabel.textContent = "FIRST TIME HERE?";
    formTitle.textContent = "Sign Up";
    formSubtitle.textContent = "Join Nova and make your space yours.";
    submitText.textContent = "SIGN UP";
    heroTitle.innerHTML = "Build your<br><em>next chapter.</em>";
    heroText.textContent = "Create your space and bring everything you need into one focused place.";
    switchLabel.textContent = "LOGIN";
    bottomQuestion.textContent = "Already have an account?";
    bottomSwitch.textContent = "Login";
    forgot.style.display = "none";
  } else {
    modeLabel.textContent = "WELCOME BACK";
    formTitle.textContent = "Login";
    formSubtitle.textContent = "Enter your details to continue.";
    submitText.textContent = "LOGIN";
    heroTitle.innerHTML = "Your space.<br><em>Your momentum.</em>";
    heroText.textContent = "A cleaner way to manage your world, built around you.";
    switchLabel.textContent = "SIGN UP";
    bottomQuestion.textContent = "New to Nova?";
    bottomSwitch.textContent = "Create an account";
    forgot.style.display = "";
  }
}

function cinematicSwitch(next) {
  if (next === signup) return;
  shell.classList.remove("is-switching");
  // Force reflow so the animation can replay every time.
  void shell.offsetWidth;
  shell.classList.add("is-switching");
  setMode(next);
  setTimeout(() => shell.classList.remove("is-switching"), 900);
}

switchBtn.addEventListener("click", () => cinematicSwitch(!signup));
bottomSwitch.addEventListener("click", () => cinematicSwitch(!signup));

eye.addEventListener("click", () => {
  password.type = password.type === "password" ? "text" : "password";
  eye.textContent = password.type === "password" ? "◉" : "◎";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = form.querySelector(".submit");
  btn.animate(
    [{transform:"scale(1)"},{transform:"scale(.97)"},{transform:"scale(1)"}],
    {duration:220}
  );
  alert(signup ? "Account form submitted." : "Login form submitted.");
});
