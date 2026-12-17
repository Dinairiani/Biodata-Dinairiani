/* =========================================================
   SCRIPT.JS — interaksi, validasi, dan informasi dinamis
   ========================================================= */

// Menampilkan tanggal dan jam lokal yang terus diperbarui.
function updateClock() {
  const now = new Date();
  const dateText = new Intl.DateTimeFormat("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  }).format(now);
  document.getElementById("currentDateTime").textContent = dateText;
  document.getElementById("yearNow").textContent = now.getFullYear();
}
updateClock();
setInterval(updateClock, 1000);

// Menghitung umur dari tanggal lahir, termasuk pemeriksaan ulang tahun.
const birthDateInput = document.getElementById("birthDate");
const ageOutput = document.getElementById("ageOutput");

function calculateAge(dateValue) {
  if (!dateValue) return "Isi tanggal lahir";
  const birth = new Date(`${dateValue}T00:00:00`);
  const today = new Date();
  if (Number.isNaN(birth.getTime()) || birth > today) return "Tanggal tidak valid";
  let age = today.getFullYear() - birth.getFullYear();
  const birthdayHasPassed =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  if (!birthdayHasPassed) age--;
  return `${age} tahun`;
}
birthDateInput.addEventListener("change", () => {
  ageOutput.textContent = calculateAge(birthDateInput.value);
});

// Mengganti tema terang dan gelap tanpa menggunakan framework.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isLight ? "Aktifkan tema gelap" : "Aktifkan tema terang");
});

// Memunculkan elemen ketika masuk ke area layar.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(section => revealObserver.observe(section));

// Tombol kembali ke atas muncul setelah halaman digulir.
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Validasi formulir: data diperiksa di browser, tidak dikirim ke server.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const subject = document.getElementById("visitorSubject").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 2 || !emailIsValid || subject.length < 2 || message.length < 10) {
    formFeedback.textContent = "Periksa kembali: nama minimal 2 karakter, email harus valid, subjek wajib diisi, dan pesan minimal 10 karakter.";
    formFeedback.style.color = "#e9a45b";
    return;
  }
  formFeedback.textContent = `Terima kasih, ${name}. Semua isian sudah valid. Formulir demo ini belum mengirim pesan ke server.`;
  formFeedback.style.color = "var(--accent)";
});
