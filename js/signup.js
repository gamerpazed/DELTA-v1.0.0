const API_URL = "https://delta-chat-backend1.onrender.com";
const form = document.querySelector("#form");
const userName = document.querySelector("#username");
const userEmail = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const passwordVisibility = document.querySelector("#passwordVisibility");
const _passwordVisibility = document.querySelector("#_passwordVisibility");
const loader = document.querySelector("#loader");
const signupBtn = document.querySelector("#signupBtn");

userName.addEventListener("input", function () {
  this.value = this.value.replace(/\s/g, "");
  if (userName.value.length > 0 && userName.value.length < 4) {
    userName.style.borderColor = "#E53935";
    userName.addEventListener("focus", function () {
      userName.style.borderColor = "#E53935";
    });
    userName.addEventListener("blur", function () {
      userName.style.borderColor = "#E53935";
    });
  } else {
    userName.style.borderColor = "#7189e8";
    userName.addEventListener("focus", function () {
      userName.style.borderColor = "#7189e8";
    });
    userName.addEventListener("blur", function () {
      userName.style.borderColor = "#8baeff";
    });
  }
});
userEmail.addEventListener("input", function () {
  this.value = this.value.trimStart().toLowerCase();
});
password.addEventListener("input", function () {
  comparePasswords();
});
confirmPassword.addEventListener("input", function () {
  comparePasswords();
});
function comparePasswords() {
  if (password.value.length > 0 && password.value.length < 8) {
    password.style.borderColor = "#E53935";
    password.addEventListener("focus", function () {
      password.style.borderColor = "#E53935";
    });
    password.addEventListener("blur", function () {
      password.style.borderColor = "#E53935";
    });
  } else {
    password.style.borderColor = "#7189e8";
    password.addEventListener("focus", function () {
      password.style.borderColor = "#7189e8";
    });
    password.addEventListener("blur", function () {
      password.style.borderColor = "#8baeff";
    });
  }
  if (
    confirmPassword.value !== password.value &&
    confirmPassword.value.length > 0
  ) {
    confirmPassword.style.borderColor = "#E53935";
    confirmPassword.addEventListener("focus", function () {
      confirmPassword.style.borderColor = "#E53935";
    });
    confirmPassword.addEventListener("blur", function () {
      confirmPassword.style.borderColor = "#E53935";
    });
  } else {
    confirmPassword.style.borderColor = "#7189e8";
    confirmPassword.addEventListener("focus", function () {
      confirmPassword.style.borderColor = "#7189e8";
    });
    confirmPassword.addEventListener("blur", function () {
      confirmPassword.style.borderColor = "#8baeff";
    });
  }
}

function checkRequirements() {
  function shortcut(passwordInput, eyeIcon) {
    let hasRun = false;
    passwordInput.addEventListener("input", function () {
      this.value = this.value.trimStart();
      if (passwordInput.value.length === 0) {
        hasRun = false;
      }
      if (passwordInput.value.length > 0) {
        eyeIcon.style.display = "block";

        if (passwordInput.value.length >= 1) {
          if (!hasRun) {
            showEye();
            hasRun = true;
          }
        }
      } else {
        eyeIcon.style.display = "none";
      }
    });
    function showEye() {
      eyeIcon.style.transition = "opacity 0.2s linear";
      eyeIcon.style.visibility = "hidden";
      eyeIcon.style.opacity = "0";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          eyeIcon.style.visibility = "visible";
          eyeIcon.style.opacity = "1";
        });
      });
    }
  }
  shortcut(password, passwordVisibility);
  shortcut(confirmPassword, _passwordVisibility);
  passwordVisibility.addEventListener("click", function () {
    if (password.type === "password") {
      password.type = "text";
      passwordVisibility.innerHTML = icons.eyeOff;
    } else {
      password.type = "password";
      passwordVisibility.innerHTML = icons.eyeOn;
    }
  });
  _passwordVisibility.addEventListener("click", function () {
    if (confirmPassword.type === "password") {
      confirmPassword.type = "text";
      _passwordVisibility.innerHTML = icons.eyeOff;
    } else {
      confirmPassword.type = "password";
      _passwordVisibility.innerHTML = icons.eyeOn;
    }
  });
}
checkRequirements();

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
    signupBtn.style.background =
      "linear-gradient(to left, #0555bd, #3022a8, #5e19bd)";
  }, 100);
  signupBtn.classList.add("clicked");
  setTimeout(function () {
    signupBtn.disabled = true;
    signupBtn.classList.remove("clicked");
  }, 150);

  const submittedUserName = userName.value.trim();
  const submittedUserEmail = userEmail.value.trim();
  const submittedUserPassword = password.value;
  const _submittedUserPassword = confirmPassword.value;
  if (
    submittedUserName.length < 4 ||
    submittedUserPassword !== _submittedUserPassword ||
    submittedUserPassword.length < 8 ||
    _submittedUserPassword.length < 8
  ) {
    loaderInitualization(2000);
    if (submittedUserName.length < 4) {
      console.log("Username must have at least 3 characters.");
      userName.focus();
    } else if (submittedUserPassword.length < 8) {
      console.log("Password must have at least 8 characters.");
      password.focus();
    } else if (submittedUserPassword !== _submittedUserPassword) {
      console.log("Passwords do not match.");
      confirmPassword.focus();
    }
    return;
  }
  const signupData = {
    username: submittedUserName,
    email: submittedUserEmail,
    password: submittedUserPassword,
  };
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signupData),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || "Signup failed.");
    }
    loaderInitualization();
    console.log("ACCOUNT CREATED SUCCESSFULLY");
    setTimeout(function () {
      window.location.href = "index.html";
    }, 1500);
  } catch (error) {
    loaderInitualization();
    console.log("SIGNUP ERROR:", error);
  }
});
function loaderInitualization(s) {
  setTimeout(function () {
    signupBtn.style.background =
      "linear-gradient(to right, #087bff 0%, #4935d8 50%, #852bfa 100%)";
    loader.style.transition = "opacity 0.5s linear";
    loader.style.opacity = "0";
    setTimeout(function () {
      loader.style.visibility = "hidden";
      loader.style.display = "none";
      signupBtn.disabled = false;
    }, 500);
  }, s || 1000);
}
