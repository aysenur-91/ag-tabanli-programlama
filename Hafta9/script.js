// =====================================================
// AfterCredits | script.js
// 1) Arama kutusu (Diziler + Türler sayfaları)
// 2) Tür kartına tıklayınca dizileri açma (Türler sayfası)
// 3) İletişim formu kontrolü (İletişim sayfası)
//
// Her bölüm { } içinde ve "varsa çalıştır" mantığıyla yazıldı.
// Yani bir sayfada o bölümün öğeleri yoksa bölüm sessizce atlanır,
// diğer bölümler bozulmaz.
// =====================================================


// =====================================================
// 1) ARAMA
// =====================================================
const aramaInput = document.getElementById("arama-input") || document.querySelector(".arama-kutusu input");
const aramaButonu = document.getElementById("arama-butonu") || document.querySelector(".arama-kutusu button");
//Arama kutusunu ve arama butonunu js ile seçiyoruz.getElementById(): Html içerisinde belirtilen id değerine
//sahip elemanı bulur.querySelector(): CSS seçicileri kullanarak html içerisindeki ilk eşleşen elemanı seçer.

// Arama kutusu bu sayfada varsa çalıştır (İletişim sayfasında yok, o yüzden atlanır)
if (aramaInput && aramaButonu) {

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
            //Kartların içindeki bilgileri tek tek alır ve metinleri birleştirir. Ve aranan kelimeyle karşılaştırır.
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
}


// =====================================================
// 2) TÜR KARTINA TIKLAYINCA 5 DİZİ AÇMA (Türler sayfası)
// =====================================================
const turSonuc = document.getElementById("tur-sonuc");
const turKartlari = document.querySelectorAll(".tur-karti");

// Sadece sayfada hem boş alan hem de tür kartları varsa çalıştır
if (turSonuc && turKartlari.length > 0) {

    // ---------- Dizi bilgileri ----------
    // Her türün altında 5 dizi var. Buraya KENDİ DİZİLERİNİ yaz:
    //   ad     -> dizinin adı
    //   bilgi  -> kartta görünecek küçük yazı (tür · yıl)
    //   gorsel -> img klasöründeki görselin yolu
    // Anahtar adları (dram, bilim-kurgu...) HTML'deki data-tur ile AYNI olmalı.
    const turVerisi = {
        dram: {
            baslik: "Dram Dizileri",
            diziler: [
                { ad: "Succession", bilgi: "Dram · 2018", gorsel: "img/succession.jpg" },
                { ad: "Grey's Anatomy", bilgi: "Dram · 2005", gorsel: "img/Grey's_anatomy.jpg" },
                { ad: "Euphoria", bilgi: "Dram · 2019", gorsel: "img/euphoria.jpg" },
                { ad: "MadMen", bilgi: "Dram · 2007", gorsel: "img/madmen.jpg" },
                { ad: "The Crown", bilgi: "Dram · 2016", gorsel: "img/the_crown.jpg" }
            ]
        },
        gerilim: {
            baslik: "Gerilim Dizileri",
            diziler: [
                { ad: "You", bilgi: "Gerilim · 2018", gorsel: "img/you.jpg" },
                { ad: "Mind Hunter", bilgi: "Gerilim · 2017", gorsel: "img/midhunter.jpg" },
                { ad: "Dark", bilgi: "Gerilim · 2017", gorsel: "img/dark.jpg" },
                { ad: "The Sinner", bilgi: "Gerilim · 2017", gorsel: "img/the_sinner.jpg" },
                { ad: "Squid Game", bilgi: "Gerilim · 2021", gorsel: "img/squid_game.jpg" }
            ]
        },
        komedi: {
            baslik: "Komedi Dizileri",
            diziler: [
                { ad: "Modern Family", bilgi: "Komedi · 2009", gorsel: "img/modern_family.jpg" },
                { ad: "The Big Bang Theory", bilgi: "Komedi · 2007", gorsel: "img/tbbt.jpg" },
                { ad: "New Girl", bilgi: "Komedi · 2011", gorsel: "img/new_girl.jpg" },
                { ad: "Community", bilgi: "Komedi · 2009", gorsel: "img/community.jpg" },
                { ad: "Brooklyn Nine Nine", bilgi: "Komedi · 2013", gorsel: "img/b99.jpg" }
            ]
        },
        fantastik: {
            baslik: "Fantastik Diziler",
            diziler: [
                { ad: "Loki", bilgi: "Fantastik · 2021", gorsel: "img/loki.jpg" },
                { ad: "Good Omens", bilgi: "Fantastik · 2019", gorsel: "img/good_omens.jpg" },
                { ad: "The Witcher", bilgi: "Fantastik · 2019", gorsel: "img/the_witcher.jpg" },
                { ad: "The Rings Of Power", bilgi: "Fantastik · 2022", gorsel: "img/trop.jpg" },
                { ad: "The Last Of Us", bilgi: "Fantastik · 2023", gorsel: "img/tlou.jpg" }
            ]
        },
        "bilim-kurgu": {
            baslik: "Bilim Kurgu Dizileri",
            diziler: [
                { ad: "Black Mirror", bilgi: "Bilim Kurgu · 2011", gorsel: "img/black_mirror.jpg" },
                { ad: "West World", bilgi: "Bilim Kurgu · 2016", gorsel: "img/west_world.jpg" },
                { ad: "Severance", bilgi: "Bilim Kurgu · 2022", gorsel: "img/severance.jpg" },
                { ad: "The 100", bilgi: "Bilim Kurgu · 2014", gorsel: "img/the100.jpg" },
                { ad: "The Mandalorian", bilgi: "Bilim Kurgu · 2019", gorsel: "img/the_mandalorian.jpg" }
            ]
        },
        aksiyon: {
            baslik: "Aksiyon Dizileri",
            diziler: [
                { ad: "Reacher", bilgi: "Aksiyon · 2022", gorsel: "img/reacher.jpg" },
                { ad: "The Punisher", bilgi: "Aksiyon · 2017", gorsel: "img/punisher.jpg" },
                { ad: "Vikings", bilgi: "Aksiyon · 2013", gorsel: "img/vikings.jpg" },
                { ad: "The Boys", bilgi: "Aksiyon · 2019", gorsel: "img/the_boys.jpg" },
                { ad: "Daredevil", bilgi: "Aksiyon · 2015", gorsel: "img/daredevil.jpg" }
            ]
        },
        animasyon: {
            baslik: "Animasyon Dizileri",
            diziler: [
                { ad: "Futurama", bilgi: "Animasyon · 1999", gorsel: "img/futurama.jpg" },
                { ad: "Attack On Titan ", bilgi: "Animasyon · 2013", gorsel: "img/attack_on_titan.jpg" },
                { ad: "The Simpsons", bilgi: "Animasyon · 1989", gorsel: "img/the_simpsons.jpg" },
                { ad: "Avatar:The Last Airbender", bilgi: "Animasyon · 2005", gorsel: "img/tla.jpg" },
                { ad: "İnside Job", bilgi: "Animasyon · 2021", gorsel: "img/ınsıde.jpg" }
            ]
        },
        romantik: {
            baslik: "Romantik Diziler",
            diziler: [
                { ad: "The Summer I Turned Pretty", bilgi: "Romantik · 2022", gorsel: "img/tsıtp.jpg" },
                { ad: "Outer Banks", bilgi: "Romantik · 2020", gorsel: "img/outer_banks.jpg" },
                { ad: "Outlander", bilgi: "Romantik · 2014", gorsel: "img/outlnder.jpg" },
                { ad: "Emily İn Paris", bilgi: "Romantik · 2020", gorsel: "img/emily_in_paris.jpg" },
                { ad: "Bridgerton", bilgi: "Romantik · 2020", gorsel: "img/bridgerton.jpg" }
            ]
        },
        polisiye: {
            baslik: "Polisiye Diziler",
            diziler: [
                { ad: "The Sopranos", bilgi: "Polisiye · 1999", gorsel: "img/the_sopranos.jpg" },
                { ad: "True Detective", bilgi: "Polisiye · 2014", gorsel: "img/true_detective.jpg" },
                { ad: "Dexter", bilgi: "Polisiye · 2006", gorsel: "img/dexter.jpg" },
                { ad: "Mare Of Easttown", bilgi: "Polisiye · 2021", gorsel: "img/mare_of_easttown.jpg" },
                { ad: "The Wire", bilgi: "Polisiye · 2002", gorsel: "img/the_wire.jpg" }
            ]
        }
    };


    // =================================================
    // İZLEME LİSTEM (tablo + ekleme + listeleme + güncelleme + silme)
    // Hiç HTML yazmadan, bu dosya sayfaya bölümü kendisi ekler.
    // Liste tarayıcının localStorage alanında saklanır.
    // =================================================
    const ANAHTAR = "aftercreditsIzlemeListesi";   // localStorage'daki kayıt adı
    const DURUMLAR = ["İzlenecek", "İzleniyor", "İzlendi"];
    let liste = [];   // eklenen dizilerin tutulduğu liste

    // Saklama: yükle ve kaydet
    function listeyiYukle() {
        try {
            const kayit = localStorage.getItem(ANAHTAR);
            liste = kayit ? JSON.parse(kayit) : [];
            if (!Array.isArray(liste)) {
                liste = [];
            }
        } catch (hata) {
            liste = [];   // kayıt bozuksa boş listeyle başla
        }
    }

    function listeyiKaydet() {
        try {
            localStorage.setItem(ANAHTAR, JSON.stringify(liste));
        } catch (hata) {
            console.warn("Liste kaydedilemedi:", hata);
        }
    }

    // Yazılan metin HTML'e girerken sayfayı bozmasın diye karakterleri temizler
    function guvenli(yazi) {
        return String(yazi)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    // Önce HTML'de hazır bir "İzleme Listem" bölümü var mı bak.
    // Yoksa JavaScript bölümü kendisi oluşturup sayfaya ekler.
    let izlemeBolumu = document.getElementById("izleme-listem");
    if (!izlemeBolumu) {
        izlemeBolumu = document.createElement("section");
        izlemeBolumu.className = "izleme-listesi";
        izlemeBolumu.id = "izleme-listem";
        izlemeBolumu.innerHTML = `
            <div class="dizi-bolum-baslik">
                <h2>İzleme Listem</h2>
                <span class="izleme-sayac" id="izleme-sayac">0 dizi</span>
            </div>
            <p class="izleme-aciklama">
                Bir türe tıkla, açılan dizilerde "+ Listeme ekle" butonuna bas.
                Durumu buradan değiştirebilir ya da diziyi silebilirsin. Listen bu tarayıcıda saklanır.
            </p>
            <p class="form-mesaj" id="izleme-mesaj"></p>
            <div class="tablo-kutusu">
                <table class="izleme-tablosu">
                    <caption class="gorunmez">İzleme listem</caption>
                    <thead>
                        <tr>
                            <th scope="col">Dizi</th>
                            <th scope="col">Tür</th>
                            <th scope="col">Durum</th>
                            <th scope="col">İşlem</th>
                        </tr>
                    </thead>
                    <tbody id="izleme-tablosu"></tbody>
                </table>
            </div>
        `;
        turSonuc.insertAdjacentElement("afterend", izlemeBolumu);
    }

    const izlemeGovde = izlemeBolumu.querySelector("#izleme-tablosu");
    const izlemeMesaji = izlemeBolumu.querySelector("#izleme-mesaj");
    const izlemeSayac = izlemeBolumu.querySelector("#izleme-sayac");

    function izlemeMesajGoster(yazi) {
        izlemeMesaji.textContent = yazi;
        izlemeMesaji.className = "form-mesaj basarili";
    }

    // Açık satırdaki "Listeme ekle" butonlarını listeye göre günceller
    function butonlariGuncelle() {
        turSonuc.querySelectorAll(".liste-ekle-butonu").forEach(function (buton) {
            const listede = liste.some(function (dizi) {
                return dizi.ad === buton.dataset.ad;
            });
            buton.textContent = listede ? "✓ Listede" : "+ Listeme ekle";
            buton.disabled = listede;
            buton.classList.toggle("listede", listede);
        });
    }

    // LİSTELEME: listeyi tabloya çizer
    function tabloyuCiz() {
        izlemeSayac.textContent = liste.length + " dizi";

        // Liste boşsa bilgi satırı göster
        if (liste.length === 0) {
            izlemeGovde.innerHTML = `
                <tr class="bos-satir">
                    <td colspan="4">Listende henüz dizi yok. Bir türe tıklayıp dizi ekleyebilirsin.</td>
                </tr>
            `;
            return;
        }

        // Her dizi için bir tablo satırı üret
        izlemeGovde.innerHTML = liste.map(function (dizi) {
            const secenekler = DURUMLAR.map(function (durum) {
                const secili = durum === dizi.durum ? " selected" : "";
                return `<option value="${durum}"${secili}>${durum}</option>`;
            }).join("");

            return `
                <tr>
                    <td class="dizi-adi">${guvenli(dizi.ad)}</td>
                    <td>${guvenli(dizi.tur)}</td>
                    <td>
                        <select class="durum-sec" data-id="${dizi.id}" aria-label="${guvenli(dizi.ad)} durumu">
                            ${secenekler}
                        </select>
                    </td>
                    <td>
                        <button type="button" class="sil-butonu" data-id="${dizi.id}">Sil</button>
                    </td>
                </tr>
            `;
        }).join("");
    }

    // EKLEME: kartın üzerindeki butona basılınca diziyi listeye ekler
    // (satır sürekli yeniden oluştuğu için tıklamayı turSonuc üzerinde dinliyoruz)
    turSonuc.addEventListener("click", function (olay) {
        const buton = olay.target.closest(".liste-ekle-butonu");
        if (!buton) {
            return;
        }

        const ad = buton.dataset.ad;

        // Aynı dizi ikinci kez eklenmesin
        const zatenVar = liste.some(function (dizi) {
            return dizi.ad === ad;
        });
        if (zatenVar) {
            return;
        }

        liste.push({
            id: Date.now(),              // her diziye benzersiz bir numara
            ad: ad,
            tur: buton.dataset.tur,
            durum: "İzlenecek"
        });

        listeyiKaydet();
        tabloyuCiz();
        butonlariGuncelle();
        izlemeMesajGoster("\"" + ad + "\" listene eklendi.");
    });

    // GÜNCELLEME: durum kutusu değişince kaydı günceller
    izlemeGovde.addEventListener("change", function (olay) {
        const kutu = olay.target;
        if (!kutu.classList.contains("durum-sec")) {
            return;
        }

        const id = Number(kutu.dataset.id);
        const dizi = liste.find(function (d) {
            return d.id === id;
        });

        if (dizi) {
            dizi.durum = kutu.value;
            listeyiKaydet();
            izlemeMesajGoster("\"" + dizi.ad + "\" durumu güncellendi: " + dizi.durum + ".");
        }
    });

    // SİLME: Sil butonuna basılınca diziyi listeden çıkarır
    izlemeGovde.addEventListener("click", function (olay) {
        const buton = olay.target.closest(".sil-butonu");
        if (!buton) {
            return;
        }

        const id = Number(buton.dataset.id);
        const silinen = liste.find(function (d) {
            return d.id === id;
        });

        // filter: silinen dışındaki tüm dizileri tutar
        liste = liste.filter(function (d) {
            return d.id !== id;
        });

        listeyiKaydet();
        tabloyuCiz();
        butonlariGuncelle();

        if (silinen) {
            izlemeMesajGoster("\"" + silinen.ad + "\" listeden silindi.");
        }
    });

    // Sayfa açılınca kayıtlı listeyi göster
    listeyiYukle();
    tabloyuCiz();


    // ---------- Açılan satırı kapatan fonksiyon ----------
    function satiriKapat() {
        turSonuc.innerHTML = "";   // alanı boşalt (CSS'teki :empty sayesinde tamamen gizlenir)
        turKartlari.forEach(function (kart) {
            kart.classList.remove("secili");
        });
    }


    // ---------- Seçilen türün satırını oluşturan fonksiyon ----------
    function satiriAc(turAdi) {
        const tur = turVerisi[turAdi];

        // Bu tür için veri girilmemişse bir şey yapma
        if (!tur) {
            return;
        }

        // Tür kartının üzerindeki yazı ("Dram", "Bilim Kurgu" gibi). Listeye türü bununla yazacağız.
        const turEtiketi = document.querySelector('.tur-karti[data-tur="' + turAdi + '"] h3').textContent;

        // Her dizi için bir kart HTML'i üret
        // .map -> listedeki her elemanı bir HTML yazısına çevirir
        // .join("") -> hepsini tek yazıda birleştirir
        const kartlarHtml = tur.diziler.map(function (dizi) {
            return `
                <div class="dizi-karti">
                    <img src="${dizi.gorsel}" alt="${guvenli(dizi.ad)}" loading="lazy">
                    <button type="button" class="liste-ekle-butonu" data-ad="${guvenli(dizi.ad)}" data-tur="${guvenli(turEtiketi)}">+ Listeme ekle</button>
                    <div class="dizi-bilgi">
                        <h3>${dizi.ad}</h3>
                        <p>${dizi.bilgi}</p>
                    </div>
                </div>
            `;
        }).join("");

        // Başlık + 5 kartı alana yaz
        turSonuc.innerHTML = `
            <div class="dizi-bolum-baslik">
                <h2>${tur.baslik}</h2>
                <a href="#" class="kapat-butonu">Kapat</a>
            </div>
            <div class="dizi-satir">${kartlarHtml}</div>
        `;

        // Kapat yazısına tıklanınca satırı kapat
        turSonuc.querySelector(".kapat-butonu").addEventListener("click", function (olay) {
            olay.preventDefault();   // sayfanın yukarı zıplamasını engeller
            satiriKapat();
        });

        // Zaten listede olan dizilerin butonunu "Listede" yap
        butonlariGuncelle();

        // Açılan alana yumuşakça kaydır
        turSonuc.scrollIntoView({ behavior: "smooth", block: "start" });
    }


    // ---------- Her tür kartına tıklama özelliği ver ----------
    turKartlari.forEach(function (kart) {
        kart.addEventListener("click", function (olay) {
            olay.preventDefault();   // href="#" yüzünden sayfa zıplamasın

            // Aynı karta ikinci kez tıklanırsa satırı kapat
            if (kart.classList.contains("secili")) {
                satiriKapat();
                return;
            }

            // Önce hepsinden "secili" işaretini kaldır, sonra sadece buna ekle
            turKartlari.forEach(function (k) {
                k.classList.remove("secili");
            });
            kart.classList.add("secili");

            // HTML'deki data-tur="dram" değerini oku ve satırı aç
            satiriAc(kart.dataset.tur);
        });
    });
}


// =====================================================
// 3) İLETİŞİM FORMU (İletişim sayfası)
// Formu kontrol eder ve teşekkür mesajı gösterir.
// =====================================================
const form = document.getElementById("iletisim-formu");

// Sayfada form varsa çalıştır (diğer sayfalarda atlanır)
if (form) {

    const adAlani = document.getElementById("ad");
    const epostaAlani = document.getElementById("eposta");
    const mesajKutusu = document.getElementById("mesaj");
    const durumMesaji = document.getElementById("form-mesaj");

    // tur: "hata" ya da "basarili"
    function mesajGoster(yazi, tur) {
        durumMesaji.textContent = yazi;
        durumMesaji.className = "form-mesaj " + tur;
    }

    // "submit" olayı: Gönder butonuna basılınca ya da Enter'a basılınca olur
    form.addEventListener("submit", function (olay) {
        olay.preventDefault();   // sayfanın yenilenmesini engeller

        const ad = adAlani.value.trim();
        const eposta = epostaAlani.value.trim();
        const mesajYazisi = mesajKutusu.value.trim();

        // Sırayla kontrol et. Biri yanlışsa mesaj verip dur.
        if (ad === "") {
            mesajGoster("Lütfen adını yaz.", "hata");
            adAlani.focus();   // imleci o alana götürür
            return;
        }

        // E-postada @ ve . olmalı
        if (!eposta.includes("@") || !eposta.includes(".")) {
            mesajGoster("Lütfen geçerli bir e-posta yaz.", "hata");
            epostaAlani.focus();
            return;
        }

        if (mesajYazisi.length < 10) {
            mesajGoster("Mesajın en az 10 karakter olmalı.", "hata");
            mesajKutusu.focus();
            return;
        }

        // Her şey doğruysa: teşekkür et ve formu temizle
        mesajGoster("Mesajın alındı, teşekkürler " + ad + "!", "basarili");
        form.reset();
    });
}


// =====================================================
// 5) "TÜMÜNÜ GÖR" ile satırı yana kaydırma (Diziler sayfası)
// Her bölümde 5 kart görünür. "Tümünü gör"e basınca satır yana
// kayar ve sıradaki 5 kart gelir. En sonda yazı "Geri dön" olur.
// Kartların hepsi HTML'de durur, CSS fazlasını yana taşırır.
// =====================================================
const diziBolumleri = document.querySelectorAll(".dizi-bolumu");

diziBolumleri.forEach(function (bolum) {
    const satir = bolum.querySelector(".dizi-satir");
    const baglanti = bolum.querySelector(".dizi-bolum-baslik a");

    // Bu bölümde satır ya da bağlantı yoksa atla
    if (!satir || !baglanti) {
        return;
    }

    // Satır yana taşıyor mu? (kart sayısı görünenden fazlaysa)
    function tasmaVarMi() {
        return satir.scrollWidth > satir.clientWidth + 5;
    }

    // Satırın en sonuna gelindi mi?
    function sonaGelindi() {
        return satir.scrollLeft + satir.clientWidth >= satir.scrollWidth - 5;
    }

    // Bağlantının yazısını ve görünürlüğünü günceller
    function baglantiyiGuncelle() {
        baglanti.classList.toggle("gizli", !tasmaVarMi());   // taşma yoksa bağlantıyı sakla
        baglanti.textContent = sonaGelindi() ? "Geri dön" : "Tümünü gör";
    }

    baglanti.addEventListener("click", function (olay) {
        olay.preventDefault();   // sayfanın yukarı zıplamasını engeller

        if (sonaGelindi()) {
            satir.scrollTo({ left: 0, behavior: "smooth" });   // başa dön
        } else {
            // Bir sayfa kadar (5 kart) yana kaydır. Kartlar arası boşluğu da hesaba kat.
            const bosluk = parseFloat(getComputedStyle(satir).columnGap) || 0;
            satir.scrollBy({ left: satir.clientWidth + bosluk, behavior: "smooth" });
        }
    });

    satir.addEventListener("scroll", baglantiyiGuncelle);       // kayarken yazıyı güncelle
    window.addEventListener("resize", baglantiyiGuncelle);      // ekran boyutu değişince
    baglantiyiGuncelle();
});