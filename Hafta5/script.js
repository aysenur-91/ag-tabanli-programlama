const aramaInput = document.getElementById("arama-input") || document.querySelector(".arama-kutusu input");
const aramaButonu = document.getElementById("arama-butonu") || document.querySelector(".arama-kutusu button");


if (!aramaInput || !aramaButonu) {
    console.warn("Arama kutusu bulunamadı: input veya button eksik.");
    throw new Error("Arama kutusu bulunamadı");
}


let kartlar = document.querySelectorAll(".tur-karti");
if (kartlar.length === 0) {
    kartlar = document.querySelectorAll(".dizi-karti");
}


const bolumler = document.querySelectorAll(".dizi-bolumu");



const mesaj = document.createElement("p");
mesaj.className = "sonuc-yok gizli";  
mesaj.textContent = "Aradığın sonuç bulunamadı. Başka bir şey yazmayı dene.";

const mesajAlani = document.querySelector("main") || document.body;
mesajAlani.prepend(mesaj);



function sadelestir(yazi) {
    return yazi
        .toLocaleLowerCase("tr")
        .replace(/ç/g, "c")
        .replace(/ğ/g, "g")
        .replace(/ı/g, "i")
        .replace(/ö/g, "o")
        .replace(/ş/g, "s")
        .replace(/ü/g, "u")
        .trim();   
}



function araYap() {
    const aranan = sadelestir(aramaInput.value);   
    let bulunanSayisi = 0;

    
    kartlar.forEach(function (kart) {
        const baslik = kart.querySelector("h3");
        const aciklama = kart.querySelector("p");
        const kartYazisi = sadelestir(
            (baslik ? baslik.textContent : "") + " " +
            (aciklama ? aciklama.textContent : "")
        );

        const eslesti = kartYazisi.includes(aranan);
        kart.classList.toggle("gizli", !eslesti);

        if (eslesti) {
            bulunanSayisi++;
        }
    });

    
    bolumler.forEach(function (bolum) {
        const gorunenKart = bolum.querySelectorAll(".dizi-karti:not(.gizli)").length;
        bolum.classList.toggle("gizli", gorunenKart === 0);
    });

    mesaj.classList.toggle("gizli", bulunanSayisi > 0);
}


aramaButonu.addEventListener("click", araYap);

aramaInput.addEventListener("input", araYap);

aramaInput.addEventListener("keydown", function (olay) {
    if (olay.key === "Enter") {
        araYap();
    }
});