// form.js: Başvuru formu gönderilince sayfa yenilenmeden bilgi mesajı gösterir.

const basvuruFormu = document.querySelector("#basvuru");
const basvuruIleti = document.querySelector("#basvuru-ileti");

basvuruFormu.addEventListener("submit", (olay) => {
  // Sunucu olmadığı için sayfanın yeniden yüklenmesini engelledim
  olay.preventDefault();

  basvuruIleti.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();
});
