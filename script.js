const tombolTema= document.querySelector(".tombol-tema");

tombolTema.addEventListener("click", function () {
  document.body.classList.toggle("mode-gelap");
  
  if (document.body.classList.contains("mode-gelap")) {
    tombolTema.textContent = "Terang";
  } else {
    tombolTema.textContent = "Gelap";
  }
});
