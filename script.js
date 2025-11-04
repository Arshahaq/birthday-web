// 🎂 BIRTHDAY PAGE SCRIPT

const texts = [
  "Text 1: Have an amazing year ahead!",
  "Text 2: You are one of a kind!",
  "Text 3: May all your dreams come true!",
  "Text 4: Keep smiling always!",
  "Text 5: Wishing you success and joy!",
  "Text 6: Stay awesome forever!",
  "Text 7: You deserve all happiness!",
  "Text 8: Enjoy your special day!",
  "Text 9: Life is brighter with you!",
  "Text 10: Happy Birthday once again!"
];

// You can replace these with image files
const backgrounds = [
  "url('bg1.jpg')",
  "url('bg2.jpg')",
  "url('bg3.jpg')",
  "url('bg4.jpg')",
  "url('bg5.jpg')",
  "url('bg6.jpg')",
  "url('bg7.jpg')",
  "url('bg8.jpg')",
  "url('bg9.jpg')",
  "url('bg10.jpg')"
];

let page = 0;

function nextPage() {
  page++;
  if (page >= texts.length) {
    page = 0;
  }

  document.getElementById("text").innerText = texts[page];
  document.getElementById("birthday-body").style.backgroundImage = backgrounds[page];
}

// 🟩 LOGIN SCRIPT ALSO HERE (for index.html)
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const error = document.getElementById("error-msg");

  if (user === "Najeeb" && pass === "arsha123") {
    window.location.href = "birthday.html";
  } else {
    error.innerText = "Invalid username or password!";
  }
}
