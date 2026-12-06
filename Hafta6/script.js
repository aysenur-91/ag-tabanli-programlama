const aramaInput = document.getElementById("arama-input") || document.querySelector(".arama-kutusu input");
const aramaButonu = document.getElementById("arama-butonu") || document.querySelector(".arama-kutusu button");
//Arama kutusunu ve arama butonunu js ile seçiyoruz.getElemntById(): Html içerisinde belirtilen ıd değer
//ne sahip elemanı bulur.querySelector(): CSS seçicileri kullanarak html içerisindeki ilk eşleşen elemanı seçer.

if (!aramaInput || !aramaButonu) {
    console.warn("Arama kutusu bulunamadı: input veya button eksik.");
    throw new Error("Arama kutusu bulunamadı");
}//Bu bölüm arama kutusunun ve butonunun html içerisinde bulunup bulunmadığını kontrol eder.

let kartlar = document.querySelectorAll(".tur-karti");
if (kartlar.length === 0) {
    kartlar = document.querySelectorAll(".dizi-karti");
}//Bu bölümde ise arama yapılacak kartları seçer.

const bolumler = document.querySelectorAll(".dizi-bolumu");//Bütün kategori bölümlerini seçer.

const mesaj = document.createElement("p");  //Bu bölüm js ile yeni bir sonuç bulunamadı paragrafı oluşturur.
mesaj.className = "sonuc-yok gizli";  
mesaj.textContent = "Aradığın sonuç bulunamadı. Başka bir şey yazmayı dene.";

const mesajAlani = document.querySelector("main") || document.body;
mesajAlani.prepend(mesaj);

function sadelestir(yazi) { //Sadeleştirme fonksiyonu , arama yapılan türkçe karakterlerden kaynaklanabilecek farklılıkları ortadan kaldırır.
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

function araYap() { //Arama işleminin tamamını yönetir.
    const aranan = sadelestir(aramaInput.value);   
    let bulunanSayisi = 0;

    
    kartlar.forEach(function (kart) {
        const baslik = kart.querySelector("h3");
        const aciklama = kart.querySelector("p");
        const kartYazisi = sadelestir(
            (baslik ? baslik.textContent : "") + " " +
            (aciklama ? aciklama.textContent : "")
        );
    //Kartların içindeki bilgileri tek tek alır ve metinleri birleştirir.Ve aranan kelimeyle karşılaştırır.Ve aranan kelimeyle karşılaştırır.
        const eslesti = kartYazisi.includes(aranan);
        kart.classList.toggle("gizli", !eslesti);
    //Toggle ise bir html elemanına class eklemek veya kaldırmak için kullanılır.
        if (eslesti) {
            bulunanSayisi++;
        }
    });

    //Bu bölüm ise yalnızca diziler sayfasındaki boş kalan dizi kategorilerini gizler.
    bolumler.forEach(function (bolum) { 
        const gorunenKart = bolum.querySelectorAll(".dizi-karti:not(.gizli)").length;
        bolum.classList.toggle("gizli", gorunenKart === 0);
    });

    mesaj.classList.toggle("gizli", bulunanSayisi > 0);
}//Kullanıcıya uyarı mesajının gösterilip , gösterilemeyeceğini belirler.

//Kodun son bölümü, kullanıcının yaptığı işlemleri algılar.
aramaButonu.addEventListener("click", araYap);

aramaInput.addEventListener("input", araYap);

aramaInput.addEventListener("keydown", function (olay) {
    if (olay.key === "Enter") {
        araYap();
    }
});



// =====================================================
// AfterCredits | iletisim.js
// İletişim formunu kontrol eder ve teşekkür mesajı gösterir.
// Not: Bu sayfada script.js'i EKLEME, sadece bu dosyayı ekle.
// =====================================================

// ---------- 1. HTML'deki parçaları bul ----------
const form = document.getElementById("iletisim-formu");
const adAlani = document.getElementById("ad");
const epostaAlani = document.getElementById("eposta");
const mesajAlani = document.getElementById("mesaj");
const durumMesaji = document.getElementById("form-mesaj");


// ---------- 2. Mesaj gösteren yardımcı fonksiyon ----------
// tur: "hata" ya da "basarili" (CSS'te farklı renk alır)
function mesajGoster(yazi, tur) {
    durumMesaji.textContent = yazi;
    durumMesaji.className = "form-mesaj " + tur;
}


// ---------- 3. Form gönderilince kontrol et ----------
// "submit" olayı: Gönder butonuna basılınca ya da Enter'a basılınca olur
form.addEventListener("submit", function (olay) {
    olay.preventDefault();   // sayfanın yenilenmesini engeller

    const ad = adAlani.value.trim();
    const eposta = epostaAlani.value.trim();
    const mesaj = mesajAlani.value.trim();

    // Sırayla kontrol et. Biri yanlışsa mesaj verip dur (return).
    if (ad === "") {
        mesajGoster("Lütfen adını yaz.", "hata");
        adAlani.focus();   // imleci o alana götürür
        return;
    }

    // E-postada @ ve . olmalı (basit bir kontrol)
    if (!eposta.includes("@") || !eposta.includes(".")) {
        mesajGoster("Lütfen geçerli bir e-posta yaz.", "hata");
        epostaAlani.focus();
        return;
    }

    if (mesaj.length < 10) {
        mesajGoster("Mesajın en az 10 karakter olmalı.", "hata");
        mesajAlani.focus();
        return;
    }

    // Her şey doğruysa: teşekkür et ve formu temizle
    mesajGoster("Mesajın alındı, teşekkürler " + ad + "!", "basarili");
    form.reset();
});
