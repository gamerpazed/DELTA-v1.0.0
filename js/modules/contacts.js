export const contactList = document.querySelector("#contactList");
export const contactPage = document.querySelector("#contactPage");
const chatList = document.querySelector("#chatList");
const chatPage = document.querySelector("#chatPage");
export const savedContacts =
  JSON.parse(localStorage.getItem("savedContacts")) || [];
const loadSavedContacts = JSON.parse(localStorage.getItem("savedContacts"));

const contactCount = document.querySelector("#contactCount");
export function checkContact(contactData) {
  const contactButtons = contactList.querySelectorAll("button");
  const contactExists = Array.from(contactButtons).some(function (contact) {
    return contact.dataset.userId === contactData.id;
  });
  if (contactExists) {
    alert("Contact already exists");
    return;
  }
  savedContacts.push(contactData);
  createContactCard(contactData);
  localStorage.setItem("savedContacts", JSON.stringify(savedContacts));
  loadIcons();
}
export function createContactCard(contactData) {
  const contact = document.createElement("button");
  contact.classList.add("contactCard");
  contact.type = "button";
  contact.dataset.userId = contactData.id;
  contact.innerHTML = `
    <span class="profilePic" data-icon="user"></span>
    <div class="userInfo">
      <div class="userName"></div>
      <div class="previousTxt"></div>
    </div>
  `;
  contact.querySelector(".userName").textContent =
    `Guest ${contactData.username}`;
  contact.querySelector(".previousTxt").textContent =
    `HI IM ${contactData.username}`;
  //const chat = contact.cloneNode(true);
  contactList.prepend(contact);
  //chatList.prepend(chat);
  loadIcons();
  contactCount.textContent = `${savedContacts.length}`;
  //check();
}
export function check() {
  /*if (savedContacts.length) {
    chatList.style.display = "block";
    emptyChatList.style.display = "none";
    chatPage.style.marginTop = "0px";
  } else {
    chatList.style.display = "none";
    emptyChatList.style.display = "flex";
    chatPage.style.marginTop = "95px";
  }*/
  if (savedContacts.length) {
    contactList.style.display = "block";
    emptyContactList.style.display = "none";
    contactPage.style.marginTop = "0px";
  } else {
    contactList.style.display = "none";
    emptyContactList.style.display = "flex";
    contactPage.style.marginTop = "165px";
  }
}
