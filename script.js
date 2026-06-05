const intro = document.getElementById("intro");
const website = document.getElementById("website");
const langToggle = document.getElementById("langToggle");
const muteBtn = document.getElementById("muteBtn");
const bgMusic = document.getElementById("bgMusic");
const guestForm = document.getElementById("guestForm");
const guestName = document.getElementById("guestName");
const guestMessage = document.getElementById("guestMessage");
const guestStatus = document.getElementById("guestStatus");

const elementsToTranslate = [
  "introTitle", "openBtnText", "name", "welcome", "monthSpan",
  "detailsHeading", "item1", "item2", "item3", "storyHeading",
  "storyText", "mapHeading", "mapSubtitle", "messageBoxTitle",
  "messageBoxText", "sendMessageBtn", "countdownHeading",
  "daysLabel", "hoursLabel", "minutesLabel", "secondsLabel"
];
let currentLang = "en";

const weddingDate = new Date("July 22, 2026 19:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;
  const days = diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;
  const hours = diff > 0 ? Math.floor((diff / (1000 * 60 * 60)) % 24) : 0;
  const minutes = diff > 0 ? Math.floor((diff / (1000 * 60)) % 60) : 0;
  const seconds = diff > 0 ? Math.floor((diff / 1000) % 60) : 0;

  document.getElementById("days").textContent = days.toString().padStart(2, "0");
  document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
  document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
  document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById("openBtn").addEventListener("click", async () => {
  intro.classList.add("hide");
  if (bgMusic) {
    bgMusic.loop = true;
    bgMusic.volume = 0.35;
    try { await bgMusic.play(); } catch (e) { console.log("Autoplay blocked"); }
  }
  setTimeout(() => {
    intro.style.display = "none";
    website.classList.add("show");
    document.body.classList.add("opened");
  }, 1000);
});

if (muteBtn && bgMusic) {
  muteBtn.addEventListener("click", () => {
    bgMusic.muted = !bgMusic.muted;
    muteBtn.textContent = bgMusic.muted ? "🔇" : "🔊";
  });
}

// الجزء السحري لإرسال الرسايل من كل الموبايلات لـ جوجل فوروم بتاعتك
if (guestForm && guestName && guestMessage) {
  guestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = guestName.value.trim();
    const message = guestMessage.value.trim();

    if (!name || !message) {
      if (guestStatus) guestStatus.textContent = currentLang === "en" ? "Please enter both your name and a message." : "برجاء كتابة الاسم والرسالة معاً.";
      return;
    }

    if (guestStatus) guestStatus.textContent = currentLang === "en" ? "Sending..." : "جاري الإرسال...";

    const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSf2Pr9l70WkpTiNa8-_IbySDfvpiY-zYA08TLwQKchS1PPD_g/formResponse";
    const formData = new URLSearchParams();
    formData.append("entry.1118182747", name);     
    formData.append("entry.36437976", message);     

    fetch(formUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString()
    })
    .then(() => {
      guestForm.reset();
      if (guestStatus) guestStatus.textContent = currentLang === "en" ? "Your message was saved ❤️" : "تم حفظ رسالتك بنجاح ❤️";
    })
    .catch((error) => {
      if (guestStatus) guestStatus.textContent = currentLang === "en" ? "Error, try again." : "حدث خطأ، حاول مرة أخرى.";
    });
  });
}

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
  langToggle.textContent = currentLang === "en" ? "عربي" : "English";
  
  elementsToTranslate.forEach((id) => {
    const element = document.getElementById(id);
    if (!element) return;
    const text = element.dataset[currentLang];
    if (text) element.textContent = text;
    const placeholderKey = currentLang === "en" ? "enPlaceholder" : "arPlaceholder";
    if (element.hasAttribute(`data-${placeholderKey}`)) {
      element.placeholder = element.getAttribute(`data-${placeholderKey}`);
    }
  });
});