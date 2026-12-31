const API_URL = "https://delta-chat-backend1.onrender.com";
const form = document.querySelector("#form");
const userEmail = document.querySelector("#email");
const password = document.querySelector("#password");
const passwordVisibility = document.querySelector("#passwordVisibility");
const loader = document.querySelector("#loader");
const signinBtn = document.querySelector("#signinBtn");
const navigation = performance.getEntriesByType("navigation")[0];


window.addEventListener("pageshow", () => {
  const navigation = performance.getEntriesByType("navigation")[0];

  if (navigation.type === "back_forward") {
    if (JSON.parse(localStorage.getItem("currentUser"))) {
      document.title = "App • DELTA";
      document.body.style.display = "none";
      window.location.replace("app.html");
    }
  }
});

if (navigation.type === "navigate") {
  if (JSON.parse(localStorage.getItem("currentUser"))) {
    document.body.style.display = "none";
    window.location.href = "app.html";
  }
} else if (navigation.type === "back_forward") {
  if (JSON.parse(localStorage.getItem("currentUser"))) {
    document.body.style.display = "none";
    window.location.href = "app.html";
  }
}

userEmail.addEventListener("input", function () {
  this.value = this.value.trimStart().toLowerCase();
});

function checkPassword() {
  let hasRun = false;
  password.addEventListener("input", function () {
    this.value = this.value.trimStart();
    if (password.value.length === 0) {
      hasRun = false;
    }
    if (password.value.length > 0) {
      passwordVisibility.style.display = "block";
      if (password.value.length >= 1) {
        if (!hasRun) {
          showEye();
          hasRun = true;
        }
      }
    } else {
      passwordVisibility.style.display = "none";
    }
  });

  function showEye() {
    passwordVisibility.style.transition = "opacity 0.2s linear";
    passwordVisibility.style.visibility = "hidden";
    passwordVisibility.style.opacity = "0";
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        passwordVisibility.style.visibility = "visible";
        passwordVisibility.style.opacity = "1";
      });
    });
  }
  passwordVisibility.addEventListener("click", function () {
    if (password.type === "password") {
      password.type = "text";
      passwordVisibility.innerHTML = icons.eyeOff;
    } else {
      password.type = "password";
      passwordVisibility.innerHTML = icons.eyeOn;
    }
  });
}
checkPassword();

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  document.activeElement.blur();
  loader.style.display = "block";
  loader.style.transition = "opacity 0.5s linear";
  loader.style.visibility = "hidden";
  loader.style.opacity = "0";
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      loader.style.visibility = "visible";
      loader.style.opacity = "1";
    });
  });
  setTimeout(function () {
    signinBtn.style.background =
      "linear-gradient(to left, #0555bd, #3022a8, #5e19bd)";
  }, 100);
  signinBtn.classList.add("clicked");
  setTimeout(function () {
    signinBtn.disabled = true;
    signinBtn.classList.remove("clicked");
  }, 150);

  if (password.value.length < 8) {
    console.log("Password must have at least 8 characters.");
    loaderInitualization(2000);
    return;
  }
  const signinData = {
    email: email.value.trim(),
    password: password.value,
  };
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(signinData),
    });
    const result = await response.json();
    if (!response.ok || !result.success) {
      loaderInitualization();
      console.log(result.message || "Sign in failed.");
      return;
    }
    loaderInitualization();
    localStorage.setItem("currentUser", JSON.stringify(result.user));
    setTimeout(function () {
      window.location.href = "app.html";
    }, 1500);
  } catch (error) {
    loaderInitualization();
    console.error("Sign in error:", error);
    console.log("Unable to connect to the server. Please try again.");
  }
});

function loaderInitualization(s) {
  setTimeout(function () {
    signinBtn.style.background =
      "linear-gradient(to right, #087bff 0%, #4935d8 50%, #852bfa 100%)";
    loader.style.transition = "opacity 0.5s linear";
    loader.style.opacity = "0";
    setTimeout(function () {
      loader.style.visibility = "hidden";
      loader.style.display = "none";
      signinBtn.disabled = false;
    }, 500);
  }, s || 1000);
}
