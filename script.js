const tombolTema= document.querySelector(".tombol-tema");

tombolTema.addEventListener("click", function () {
  document.body.classList.toggle("mode-gelap");
  
  if (document.body.classList.contains("mode-gelap")) {
    tombolTema.textContent = "☀️";
  } else {
    tombolTema.textContent = "🌙";
  }
});

const tombolAtas = document.querySelector (".tombol-atas")

tombolAtas.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });                              
});

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    tombolAtas.classList.add("muncul");
  } else {
    tombolAtas.classList.remove("muncul");
  }
});

const semuaAnimasi = document.querySelectorAll(".animasi");

const pengamat = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("aktif");
    }
  });
});

semuaAnimasi.forEach((elemen) => {
  pengamat.observe(elemen);
});
