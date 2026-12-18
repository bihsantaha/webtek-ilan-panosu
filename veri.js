// veri.js: İlan verisini JSON dosyasından çeker. Sayfadaki öğelerle doğrudan ilgilenmez.

export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);

  // Dosya bulunamazsa veya sunucu hata verirse durum kodunu göstererek hata fırlattım
  if (!yanit.ok) {
    throw new Error(`HTTP hatası (${yanit.status})`);
  }

  return await yanit.json();
}
