// app.js: İlanları listeler, süzgeç ve arama işlemlerini yönetir, başvuracaklarım listesini saklar.
import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const DEPO_ANAHTARI = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  veri: "Veri",
  sistem: "Sistem"
};

let ilanlar = [];
let basvuracaklarim = listeyiOku();

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Sayfa açıldığında daha önce kaydettiğim ilan id'lerini localStorage'dan okuyorum
function listeyiOku() {
  try {
    const kayitli = localStorage.getItem(DEPO_ANAHTARI);
    const dizi = kayitli ? JSON.parse(kayitli) : [];
    return Array.isArray(dizi) ? dizi.map(Number) : [];
  } catch {
    // localStorage içindeki veri bozulursa sayfa çökmesin diye boş dizi döndürdüm
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const listedeMi = basvuracaklarim.includes(ilan.id);
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = listedeMi ? "basvur eklendi" : "basvur";
  dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Seçili alan ve arama metnine göre ilanları süzüp ekrana basıyorum
function suzVeCiz() {
  const seciliAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const suzulmus = ilanlar.filter((ilan) => {
    const alanUygun = seciliAlan === "" || ilan.alan === seciliAlan;
    const metinUygun =
      aranan === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);

    return alanUygun && metinUygun;
  });

  ciz(suzulmus);
}

// Her karta ayrı dinleyici koymak yerine #ilanlar üzerinde tek dinleyici kullandım
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const kartOgesi = dugme.closest(".kart");
  // dataset her zaman metin döndürdüğü için karşılaştırmadan önce Number ile sayıya çevirdim
  const ilanId = Number(kartOgesi.dataset.id);

  if (basvuracaklarim.includes(ilanId)) {
    basvuracaklarim = basvuracaklarim.filter((id) => id !== ilanId);
  } else {
    basvuracaklarim.push(ilanId);
  }

  listeyiKaydet();
  sayaciGuncelle();
  suzVeCiz();
});

$("#alan").addEventListener("change", suzVeCiz);
$("#arama").addEventListener("input", suzVeCiz);

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    suzVeCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
