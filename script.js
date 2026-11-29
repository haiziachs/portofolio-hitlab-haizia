// ===== 1. Dark Mode Toggle =====
const tombolTema = document.querySelector("#btn-tema");

const gantiTema = () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    tombolTema.textContent = "☀️ Light Mode";
  } else {
    tombolTema.textContent = "🌙 Dark Mode";
  }
};

tombolTema.addEventListener("click", gantiTema);


// ===== 2. Form Handling =====
const form = document.querySelector("#form-kontak");
const konfirmasi = document.querySelector("#konfirmasi");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nama = document.querySelector("#nama").value;
  konfirmasi.textContent = "Halo " + nama + ", pesan Anda berhasil terkirim!";

  form.reset();
});


// ===== 3. Smooth Scroll =====
const linkMenu = document.querySelectorAll("nav a");

linkMenu.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const tujuan = document.querySelector(link.getAttribute("href"));
    tujuan.scrollIntoView({ behavior: "smooth" });
  });
});