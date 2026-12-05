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
  if (window.scrollY > 200) {
    tombolAtas.classList.add("muncul");
  } else {
    tombolAtas.classList.remove("muncul");
  }
});
