const API_URL = "https://delta-chat-backend1.onrender.com";

const params = new URLSearchParams(window.location.search);
const token = params.get("token");

const form = document.querySelector("#form");
const verificationForm = document.querySelector("#verificationForm");
const passwordUpdated = document.querySelector("#passwordUpdated");

const updateBtn = document.querySelector("#updateBtn");
const loader = document.querySelector("#loader");
const loaderSignin = document.querySelector("#loaderSignin");
const spinner = document.querySelector("#spinner");

const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");

const passwordVisibility = document.querySelector("#passwordVisibility");
const _passwordVisibility = document.querySelector("#_passwordVisibility");

const signinBtn = document.querySelector("#signinBtn");

function spin() {
  spinner.style.display = "block";
  spinner.style.transition = "opacity 1s ease-in-out";
  spinner.style.visibility = "hidden";
  spinner.style.opacity = "0";

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      spinner.style.visibility = "visible";
      spinner.style.opacity = "1";
    });
  });
}

function loaderInitualization(loader, Btn) {
  setTimeout(function () {
    Btn.style.background =
      "linear-gradient(to right, #087bff 0%, #4935d8 50%, #852bfa 100%)";

    loader.style.transition = "opacity 0.5s linear";
    loader.style.opacity = "0";

    setTimeout(function () {
      loader.style.visibility = "hidden";
      loader.style.display = "none";
      Btn.disabled = false;
    }, 500);
  }, 1000);
}

function showVerificationError(message) {
  console.error(message);

  verificationForm.style.display = "none";
  form.style.display = "none";

  // Replace this with your existing invalid/expired-link screen if available.
}

async function verifyEmail() {
  if (!token) {
    showVerificationError("Missing reset token.");
    return;
  }

  spin();

  try {
    const response = await fetch(`${API_URL}/api/verify-reset-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        token: token,
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Invalid or expired reset link.");
    }

    setTimeout(function () {
      document.querySelector(".email-icon").innerHTML = icons.emailSent;

      setTimeout(function () {
        verificationForm.style.transition = "opacity 0.7s ease-in-out";
        verificationForm.style.visibility = "visible";
        verificationForm.style.opacity = "1";

        setTimeout(function () {
          verificationForm.style.opacity = "0";

          setTimeout(function () {
            verificationForm.style.visibility = "hidden";
            verificationForm.style.display = "none";

            form.style.display = "flex";
            form.style.visibility = "visible";
            form.style.opacity = "0";
            form.style.transition = "opacity 0.7s ease-in-out";

            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                form.style.opacity = "1";
              });
            });
          }, 1000);
        }, 1500);
      }, 1500);
    }, 1000);
  } catch (error) {
    showVerificationError(error.message);
  }
}

verifyEmail();

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  document.activeElement.blur();

  const newPassword = password.value;
  const confirmedPassword = confirmPassword.value;

  if (newPassword.length < 8) {
    console.log("Password must have at least 8 characters.");
    return;
  }

  if (newPassword !== confirmedPassword) {
    console.log("Passwords do not match.");
    return;
  }

  updateBtn.disabled = true;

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
    updateBtn.style.background =
      "linear-gradient(to left, #0555bd, #3022a8, #5e19bd)";
  }, 100);

  updateBtn.classList.add("clicked");

  setTimeout(function () {
    updateBtn.classList.remove("clicked");
  }, 150);

  try {
    const response = await fetch(`${API_URL}/api/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        token: token,
        new_password: newPassword,
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Unable to update password.");
    }

    console.log(result.message);

    setTimeout(function () {
      loaderInitualization(loader, updateBtn);
    }, 3500);

    setTimeout(function () {
      form.style.transition = "opacity 0.5s ease-in-out";
      form.style.opacity = "0";

      setTimeout(function () {
        form.style.visibility = "hidden";
        form.style.display = "none";

        passwordUpdated.style.display = "flex";
        passwordUpdated.style.visibility = "visible";
        passwordUpdated.style.transition = "opacity 0.5s ease-in-out";
        passwordUpdated.style.opacity = "0";

        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            passwordUpdated.style.opacity = "1";
          });
        });
      }, 1000);
    }, 5000);
  } catch (error) {
    loaderInitualization(loader, updateBtn);
    console.error("Password update error:", error.message);
  }
});

password.addEventListener("input", comparePasswords);
confirmPassword.addEventListener("input", comparePasswords);

function comparePasswords() {
  if (password.value.length > 0 && password.value.length < 8) {
    password.style.borderColor = "#E53935";
  } else {
    password.style.borderColor = "#7189e8";
  }

  if (
    confirmPassword.value.length > 0 &&
    confirmPassword.value !== password.value
  ) {
    confirmPassword.style.borderColor = "#E53935";
  } else {
    confirmPassword.style.borderColor = "#7189e8";
  }
}

function checkPassword() {
  function shortcut(passwordInput, eyeIcon) {
    let hasRun = false;

    passwordInput.addEventListener("input", function () {
      this.value = this.value.trimStart();

      if (passwordInput.value.length === 0) {
        hasRun = false;
        eyeIcon.style.display = "none";
        eyeIcon.style.opacity = "0";
        return;
      }

      eyeIcon.style.display = "block";

      if (!hasRun) {
        eyeIcon.style.transition = "opacity 0.2s linear";
        eyeIcon.style.visibility = "hidden";
        eyeIcon.style.opacity = "0";

        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            eyeIcon.style.visibility = "visible";
            eyeIcon.style.opacity = "1";
          });
        });

        hasRun = true;
      }
    });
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

checkPassword();

signinBtn.addEventListener("click", function () {
  signinBtn.disabled = true;

  loaderSignin.style.display = "block";
  loaderSignin.style.transition = "opacity 0.5s linear";
  loaderSignin.style.visibility = "hidden";
  loaderSignin.style.opacity = "0";

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      loaderSignin.style.visibility = "visible";
      loaderSignin.style.opacity = "1";
    });
  });

  setTimeout(function () {
    signinBtn.style.background =
      "linear-gradient(to left, #0555bd, #3022a8, #5e19bd)";
  }, 100);

  signinBtn.classList.add("clicked");

  setTimeout(function () {
    signinBtn.classList.remove("clicked");
  }, 150);

  setTimeout(function () {
    window.location.href = "index.html";
  }, 2000);
});
