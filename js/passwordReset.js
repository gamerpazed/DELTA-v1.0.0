const API_URL = "https://delta-chat-backend1.onrender.com";
const formBox = document.querySelector("#formBox");
const form = document.querySelector("#form");
const successfulFormBox = document.querySelector("#successfulFormBox");
const userEmail = document.querySelector("#email");
const loader = document.querySelector("#loader");
const loaderTwo = document.querySelector("#loaderTwo");
const submitBtn = document.querySelector("#submitBtn");
const backSigninBtn = document.querySelector("#backSigninBtn");
const retrySubmission = document.querySelector("#retrySubmission");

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
    submitBtn.style.background =
      "linear-gradient(to left, #0555bd, #3022a8, #5e19bd)";
  }, 100);
  submitBtn.classList.add("clicked");
  setTimeout(function () {
    submitBtn.disabled = true;
    submitBtn.classList.remove("clicked");
  }, 150);
  submitEmail();
});

async function submitEmail() {
  try {
    const response = await fetch(`${API_URL}/api/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  email: userEmail.value.trim().toLowerCase()
}),
    const result = await response.json();
    if (!response.ok || !result.success) {
      loaderInitualization();
      console.log(result.message || "Failed to send recovery email.");
      return;
    }
    loaderInitualization();
    console.log(response);
    console.log(result);
    console.log("Recovery email accepted for delivery.");
    setTimeout(function () {
      successfulFormBox.style.display = "flex";
      form.style.display = "none";
    }, 1500);
  } catch (error) {
    loaderInitualization();
    console.error("Password recovery error:", error);
    console.log("Unable to connect to the server. Please try again.");
  }
}

function loaderInitualization(s) {
  setTimeout(function () {
    submitBtn.style.background =
      "linear-gradient(to right, #087bff 0%, #4935d8 50%, #852bfa 100%)";
    loader.style.transition = "opacity 0.5s linear";
    loader.style.opacity = "0";
    setTimeout(function () {
      loader.style.visibility = "hidden";
      loader.style.display = "none";
      submitBtn.disabled = false;
    }, 500);
  }, s || 1000);
}

retrySubmission.addEventListener("click", function () {
  //let prevousEmail = userEmail.value;
  form.style.display = "flex";
  successfulFormBox.style.display = "none";
  //userEmail.value = prevousEmail;
});
backSigninBtn.addEventListener("click", function (event) {
  event.preventDefault();
  document.activeElement.blur();
  loaderTwo.style.display = "block";
  loaderTwo.style.transition = "opacity 0.5s linear";
  loaderTwo.style.visibility = "hidden";
  loaderTwo.style.opacity = "0";
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      loaderTwo.style.visibility = "visible";
      loaderTwo.style.opacity = "1";
    });
  });
  setTimeout(function () {
    backSigninBtn.style.background =
      "linear-gradient(to left, #0555bd, #3022a8, #5e19bd)";
  }, 100);
  backSigninBtn.classList.add("clicked");
  setTimeout(function () {
    backSigninBtn.disabled = true;
    backSigninBtn.classList.remove("clicked");
  }, 150);
  setTimeout(function () {
    window.location.href = "index.html";
  }, 2000);
  setTimeout(function () {
    backSigninBtn.style.background =
      "linear-gradient(to right, #087bff 0%, #4935d8 50%, #852bfa 100%)";
    loaderTwo.style.transition = "opacity 0.5s linear";
    loaderTwo.style.opacity = "0";
    setTimeout(function () {
      loaderTwo.style.visibility = "hidden";
      loaderTwo.style.display = "none";
      backSigninBtn.disabled = false;
    }, 500);
  }, 1500);
});
