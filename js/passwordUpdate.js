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
const newPassword = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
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
spin();
async function verifyEmail() {
  try {
    const response = await fetch(`${API_URL}/verify-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ token }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message);
    }
    setTimeout(function () {
      const emailIcon = (document.querySelector(".email-icon").innerHTML =
        icons.emailSent);
      setTimeout(function () {
        verificationForm.style.transition = "opacity 0.7s ease-in-out";
        verificationForm.style.visibility = "visible";
        verificationForm.style.opacity = "1";
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            setTimeout(function () {
              verificationForm.style.opacity = "0";
              setTimeout(function () {
                verificationForm.style.visibility = "hidden";
                setTimeout(function () {
                  verificationForm.style.display = "none";
                }, 100);
              }, 1000);
            }, 500);
          });
        });
        form.style.transition = "opacity 0.7s ease-in-out";
        form.style.opacity = "0";
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            setTimeout(function () {
              form.style.display = "flex";
              form.style.visibility = "hidden";
              setTimeout(function () {
                form.style.visibility = "visible";
                form.style.opacity = "1";
              }, 1500);
            }, 1500);
          });
        });
      }, 1500);
    }, 5000);
    // Show successful verification screen
  } catch (error) {
    // Show verification error screen
    console.log(error.message);
  }
}
verifyEmail();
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
    updateBtn.style.background =
      "linear-gradient(to left, #0555bd, #3022a8, #5e19bd)";
  }, 100);
  updateBtn.classList.add("clicked");
  setTimeout(function () {
    updateBtn.disabled = true;
    updateBtn.classList.remove("clicked");
  }, 150);
  const password = newPassword.value;
  const confirm = confirmPassword.value;
  if (password !== confirm) {
    console.log("Passwords do not match");
    return;
  }
  try {
    const response = await fetch(`${API_URL}/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: token,
        newPassword: password,
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message);
    }
    setTimeout(function () {
      loaderInitualization(loader, updateBtn);
    }, 3500);
    setTimeout(function () {
      form.style.transition = "opacity 0.5s ease-in-out";
      form.style.visibility = "visible";
      form.style.opacity = "1";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          setTimeout(function () {
            form.style.opacity = "0";
            setTimeout(function () {
              form.style.visibility = "hidden";
              setTimeout(function () {
                form.style.display = "none";
              }, 500);
            }, 1000);
          }, 400);
        });
      });
      passwordUpdated.style.transition = "opacity 0.5s ease-in-out";
      passwordUpdated.style.opacity = "0";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          setTimeout(function () {
            passwordUpdated.style.display = "flex";
            passwordUpdated.style.visibility = "hidden";
            setTimeout(function () {
              passwordUpdated.style.visibility = "visible";
              passwordUpdated.style.opacity = "1";
            }, 1000);
          }, 900);
        });
      });
    }, 5000);
    console.log(result.message);
  } catch (error) {
    console.log(error.message);
  }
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
function checkPassword() {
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
checkPassword();
signinBtn.addEventListener("click", function () {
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
    signinBtn.disabled = true;
    signinBtn.classList.remove("clicked");
  }, 150);

  setTimeout(function () {
    setTimeout(function () {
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
    }, 1500);
    loaderInitualization(loaderSignin, signinBtn);
    setTimeout(function () {
      window.location.href = "index.html";
    }, 2000);
  }, 1500);
});
