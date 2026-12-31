import {
  generateQRCode,
  startQRScanner,
  stopQRScanner,
} from "./modules/QRSystem.js";
import {
  savedContacts,
  createContactCard,
  checkContact,
  contactList,
} from "./modules/contacts.js";

const signoutBtn = document.querySelector("#signoutBtn");
const topBar = document.querySelector("#topBar");
const qrSystem = document.querySelector("#qrSystem");
const bottomNav = document.querySelector("#bottomNav");
const searchBox = document.querySelector("#searchBox");
const qrTabs = document.querySelector("#qrTabs");
const qrCodeContainer = document.querySelector("#qrCodeContainer");
const qrScannerContainer = document.querySelector("#qrScannerContainer");
const QRNav = document.querySelector("#QRNav");
const backBtn = document.querySelector("#backBtn");
const qrCodeBtn = document.querySelector("#qrCodeBtn");
const qrScannerBtn = document.querySelector("#qrScannerBtn");
const settingsBox = document.querySelector("#settingsBox");
const chatPage = document.querySelector("#chatPage");
const discoverPage = document.querySelector("#discoverPage");
const emptyChatList = document.querySelector("#emptyChatList");
const emptyContactList = document.querySelector("#emptyContactList");
const contactPage = document.querySelector("#contactPage");
const addContact = document.querySelector("#addContact");
const contactHeading = document.querySelector("#contactHeading");
const topTxt = document.querySelector("#topTxt");
const navigation = performance.getEntriesByType("navigation")[0];
const tabs = [
  document.querySelector("#chatsBtn"),
  document.querySelector("#contactsBtn"),
  document.querySelector("#discoverBtn"),
  document.querySelector("#settingsBtn"),
];

const lastActiveTab = localStorage.getItem("activeTab");
let activeTab = tabs[0];
let QRPage = localStorage.getItem("QRPage") || "false";


window.addEventListener("pageshow", () => {
  const navigation = performance.getEntriesByType("navigation")[0];

  if (navigation.type === "back_forward") {
    if (!JSON.parse(localStorage.getItem("currentUser"))) {
      document.title = "Sign In • DELTA";
      document.body.style.display = "none";
      window.location.replace("index.html");
    }
  }
});

if (navigation.type === "navigate") {
  localStorage.removeItem("activeTab");
  localStorage.removeItem("QRPage");
  localStorage.removeItem("qrCodeActive");
  localStorage.removeItem("qrScannerActive");
  initualizedPages();
  savedContacts.forEach(function (savedData) {
    createContactCard(savedData);
  });
} else if (navigation.type === "reload") {
  activeTab = document.getElementById(lastActiveTab) || tabs[0];
  initualizedPages();
  if (QRPage === "true") {
    openQRPage();
  }
  savedContacts.forEach(function (savedData) {
    createContactCard(savedData);
  });
} else if (navigation.type === "back_forward") {
  if (!JSON.parse(localStorage.getItem("currentUser"))) {
    document.body.style.display = "none";
    window.location.href = "index.html";
  }
} else if (navigation.type === "prerender") {
  console.log("Page was prerendered");
}

function initualizedTabs() {
  activeTab.querySelector(".svg").style.color = "blue";
  activeTab.querySelector(".tabTxt").style.color = "blue";
  activeTab.querySelector(".dot").style.backgroundColor = "blue";
  activeTab.style.transform = "scale(1)";
  activeTab.disabled = true;
  tabs.forEach(function (clickedBtn) {
    localStorage.removeItem("savedOtherBtn");
    clickedBtn.addEventListener("click", function () {
      activeTab = clickedBtn;
      if (activeTab.id === clickedBtn.id) {
        clickedBtn.querySelector(".svg").style.color = "blue";
        clickedBtn.querySelector(".tabTxt").style.color = "blue";
        clickedBtn.querySelector(".dot").style.backgroundColor = "blue";
        clickedBtn.style.transform = "scale(1)";
        clickedBtn.disabled = true;
      }
      localStorage.setItem("activeTab", activeTab.id);
      initualizedPages();
      tabs.forEach(function (otherBtn) {
        if (otherBtn.id !== clickedBtn.id) {
          otherBtn.querySelector(".svg").style.color = "#26344a";
          otherBtn.querySelector(".tabTxt").style.color = "#26344a";
          otherBtn.querySelector(".dot").style.backgroundColor = "#26344a";
          otherBtn.style.transform = "scale(0.85)";
          otherBtn.disabled = false;
        }
      });
    });
  });
}
initualizedTabs();
function initualizedPages() {
  topBar.style.display = "block";
  bottomNav.style.display = "flex";
  topTxt.style.display = "flex";
  contactHeading.style.display = "none";
  contactPage.style.display = "none";
  chatPage.style.display = "none";
  discoverPage.style.display = "none";
  addContact.style.display = "none";
  searchBox.style.display = "none";
  settingsBox.style.display = "none";
  qrTabs.style.display = "none";
  QRNav.style.display = "none";
  qrSystem.style.display = "none";
  function loadPageContent() {
    if (activeTab === tabs[0]) {
      topTxt.querySelector("h1").textContent = "Chats";
      topTxt.querySelector("p").textContent = "Your conversations.";
      searchBox.style.display = "flex";
      chatPage.style.display = "flex";
      if (savedContacts.length) {
        chatList.style.display = "block";
        emptyChatList.style.display = "none";
        chatPage.style.marginTop = "0px";
      } else {
        chatList.style.display = "none";
        emptyChatList.style.display = "flex";
        chatPage.style.marginTop = "95px";
      }
    } else if (activeTab === tabs[1]) {
      searchBox.style.display = "flex";
      topTxt.querySelector("h1").textContent = "Contacts";
      topTxt.querySelector("p").textContent = "Your contacts.";
      contactHeading.style.display = "flex";
      contactPage.style.display = "block";
      addContact.style.display = "block";
      if (savedContacts.length) {
        contactList.style.display = "block";
        emptyContactList.style.display = "none";
        contactPage.style.marginTop = "0px";
      } else {
        contactList.style.display = "none";
        emptyContactList.style.display = "flex";
        contactPage.style.marginTop = "165px";
      }
      addContact.addEventListener("click", openQRPage);
    } else if (activeTab === tabs[2]) {
      topTxt.querySelector("h1").textContent = "Discover More";
      topTxt.querySelector("p").textContent = "Make DELTA yours. Explore more.";
      discoverPage.style.display = "flex";
    } else if (activeTab === tabs[3]) {
      settingsBox.style.display = "flex";
      topTxt.querySelector("h1").textContent = "Settings";
      topTxt.querySelector("p").textContent = "Customize your experience.";
    }
  }
  loadPageContent();
}

function openQRPage() {
  let qrCode = localStorage.getItem("qrCodeActive") || "true";
  let qrScanner = localStorage.getItem("qrScannerActive") || "false";
  qrCodeContainer.style.display = "flex";
  qrScannerContainer.style.display = "none";
  qrCodeBtn.style.color = "blue";
  qrCodeBtn.style.backgroundColor = "white";
  qrScannerBtn.style.color = "black";
  qrScannerBtn.style.backgroundColor = "transparent";
  generateQRCode(JSON.parse(localStorage.getItem("currentUser")));
  qrSystem.style.display = "flex";
  localStorage.setItem("QRPage", "true");
  QRPage = localStorage.getItem("QRPage");
  searchBox.style.display = "none";
  contactHeading.style.display = "none";
  contactPage.style.display = "none";
  addContact.style.display = "none";
  emptyContactList.style.display = "none";
  bottomNav.style.display = "none";
  qrTabs.style.display = "flex";
  backBtn.style.display = "block";
  topTxt.style.display = "none";
  QRNav.style.display = "flex";

  qrCodeBtn.addEventListener("click", function () {
    qrCodeContainer.style.display = "flex";
    qrScannerContainer.style.display = "none";
    localStorage.setItem("qrCodeActive", "true");
    localStorage.setItem("qrScannerActive", "false");
    qrCodeBtn.style.color = "blue";
    qrCodeBtn.style.backgroundColor = "white";
    qrScannerBtn.style.color = "black";
    qrScannerBtn.style.backgroundColor = "transparent";
    generateQRCode(JSON.parse(localStorage.getItem("currentUser")));
    stopQRScanner();
  });
  qrScannerBtn.addEventListener("click", function () {
    qrScannerContainer.style.display = "flex";
    qrCodeContainer.style.display = "none";
    localStorage.setItem("qrCodeActive", "false");
    localStorage.setItem("qrScannerActive", "true");

    qrScannerBtn.style.color = "blue";
    qrScannerBtn.style.backgroundColor = "white";
    qrCodeBtn.style.color = "black";
    qrCodeBtn.style.backgroundColor = "transparent";
    startQRScanner();
  });
  backBtn.addEventListener("click", function () {
    stopQRScanner();
    localStorage.setItem("qrScannerActive", "false");
    localStorage.setItem("QRPage", "false");
    QRPage = localStorage.getItem("QRPage");
    initualizedPages();
  });
}

signoutBtn.addEventListener("click", function () {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
});