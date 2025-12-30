/* ===== AYARLAR ===== */
const DOGRU_SIFRE = "14012024";
const TANISMA_TARIHI = new Date("2024-01-14T14:00:00");

const muzikler = [
  "muzik1.mp3",
  "muzik2.mp3",
  "muzik3.mp3"
];

let muzikIndex = 0;

/* ===== ELEMENTLER ===== */
const lockScreen = document.getElementById("lockScreen");
const passwordInput = document.getElementById("password");
const hint = document.getElementById("lockHint");
const audio = document.getElementById("bgMusic");
const gallery = document.getElementById("gallery");
const counterEl = document.getElementById("timeCounter");
const finalModal = document.getElementById("finalModal");

/* ===== MÜZİK SİSTEMİ ===== */
audio.src = muzikler[muzikIndex];
audio.volume = 0.4;

audio.addEventListener("ended", () => {
  muzikIndex = (muzikIndex + 1) % muzikler.length;
  audio.src = muzikler[muzikIndex];
  audio.play();
});

/* ===== ŞİFRE ===== */
passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (passwordInput.value === DOGRU_SIFRE) {

      lockScreen.style.opacity = "0";
      setTimeout(() => lockScreen.remove(), 800);

      audio.play();

    } else {
      passwordInput.classList.add("shake");
      hint.innerHTML = "İpucu: <br> TANIŞMA TARİHİMİZİ HATIRLA.";
      hint.style.color = "var(--gold)";
      passwordInput.value = "";

      setTimeout(() => {
        passwordInput.classList.remove("shake");
      }, 500);
    }
  }
});

/* ===== SAYAÇ ===== */
function updateCounter() {
  const now = new Date();
  const diff = now - TANISMA_TARIHI;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  counterEl.textContent =
    `${days} gün ${hours} saat ${minutes} dakika`;

  counterEl.classList.remove("heartbeat");
  void counterEl.offsetWidth;
  counterEl.classList.add("heartbeat");
}

setInterval(updateCounter, 1000);
updateCounter();

/* ===== TARİHLİ GALERİ ===== */
const today = new Date().toISOString().split("T")[0];

const openDates = [
  "2024-01-01","2024-02-01","2024-03-01","2024-04-01","2024-05-01",
  "2024-06-01","2024-07-01","2024-08-01","2024-09-01","2024-10-01",
  "2024-11-01","2024-12-01","2025-01-01","2025-02-01","2025-03-01",
  "2025-04-01","2025-05-01","2025-06-01","2026-01-01"
];

const notlar = [
    "Bir bakışınla başladı her şey, kalbimde koptu o tatlı fırtına.",
    "Gözlerin değdi gözlerime, dünya döndü senin o güzel hatırına.",
    "İlk kahve, ilk heyecan; meğer ömürlükmüş o saniyeler yan yana.",
    "Zaman durdu sanki Cemre, ruhum doydu senin o eşsiz sevgana.",
    "Adını her andığımda, çiçekler açar içimin en derin köşesinde.",
    "Sessizce yürüdük bu yolda, aşkın melodisi saklı her nefesinde.",
    "Kışın ortasında baharı getirdin, güneş doğdu gönlümün zerresine.",
    "Sen güldün ya sevgilim, hayat neşe kattı ömrümün her karesine.",
    "Elini tuttuğum o an, anladım ki evim artık senin yanınmış.",
    "Paylaştığımız her küçük an, kalbime kazınan en büyük anıymış.",
    "Yıldızlar şahit olsun ki, senin sevgin ruhumun tek ilacıymış.",
    "Ne yaşarsak yaşayalım, seninle olmak hayatın en güzel tacıymış.",
    "Bir rüya değil bu yaşadığımız, gerçeğin en tatlı, en saf hali.",
    "Cemre’m sen varken yanımda, kalmaz bu gönlün hiçbir kederi, hali.",
    "Eksik kalan ne varsa tamamlandı, buldum sayende o eşsiz hayali.",
    "Yıllar geçse de değişmeyecek, sana olan aşkımın o sonsuz meali.",
    "Bugünümüz dünden güzel, yarınımız seninle hep umut dolu.",
    "Attığımız her adımda çiçeklendi, aşkımızın o bitmez sevgi yolu.",
    "Ve şimdi yeni bir yıla... Kalbim seninle, ruhum sevginle hep dolu!"
];
/* ===== TARİHLİ GALERİ DÜZELTMESİ ===== */
for (let i = 1; i <= 19; i++) {
  const box = document.createElement("div");
  box.className = "moment-box";

  // Kesin tarih kontrolü
  const hedefTarih = new Date(openDates[i - 1] + "T00:00:00");
  const simdi = new Date();
  const locked = simdi < hedefTarih; 

  let countdownHTML = "";
  if (locked) {
    countdownHTML = `<div class="countdown" data-date="${hedefTarih.toISOString()}">Hesaplanıyor...</div>`;
  }

  box.innerHTML = `
    <div class="overlay">
      <span>${locked ? "KİLİTLİ" : "ANI " + (i < 10 ? "0"+i : i)}</span>
    </div>
    <img src="${i}.jpg">
    <div class="caption">${notlar[i-1]}</div>
    ${countdownHTML}
  `;

  // TIKLAMA KONTROLÜ: Sadece kilitli değilse (locked === false) fonksiyonları çalıştır
  if (!locked) {
    box.addEventListener("click", () => {
      box.classList.toggle("reveal");

      if (i === 19) {
        // Final efektleri
        document.body.style.transition = "background-color 2s";
        document.body.style.backgroundColor = "rgba(0,0,0,0.9)";
        gallery.style.opacity = "0.3";
        
        audio.pause();
        audio.src = "ozel_sarki.mp3";
        audio.play();
        
        havaiFisekPatlat();
        setTimeout(() => {
          finalModal.style.display = "flex";
        }, 5000);
      }
    });
  } else {
    // Kilitliyse tıklanmayı engelle ve imleci değiştir
    box.style.cursor = "not-allowed";
    box.addEventListener("click", (e) => {
      e.stopPropagation(); // Tıklamanın yayılmasını durdur
      alert("Bu anı henüz kilitli sevgilim, zamanı gelince kendiliğinden açılacak! ❤️");
    });
  }

  gallery.appendChild(box);
}

function updateCountdowns() {
  const countdowns = document.querySelectorAll(".countdown");

  countdowns.forEach(el => {
    const target = new Date(el.dataset.date);
    const now = new Date();
    const diff = target - now;

    if (diff <= 0) {
      el.textContent = "Artık açılabilir.";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    el.textContent = `⏳ ${days} gün ${hours} saat ${minutes} dakika`;
  });
}

setInterval(updateCountdowns, 1000);
updateCountdowns();

function karYagdir() {
  const snowContainer = document.createElement("div");
  snowContainer.style.position = "fixed";
  snowContainer.style.top = "0";
  snowContainer.style.left = "0";
  snowContainer.style.width = "100%";
  snowContainer.style.height = "100%";
  snowContainer.style.pointerEvents = "none";
  snowContainer.style.zIndex = "9998";
  document.body.appendChild(snowContainer);

  setInterval(() => {
    const snowflake = document.createElement("div");
    snowflake.innerHTML = "❄";
    snowflake.style.position = "absolute";
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.top = "-20px";
    snowflake.style.color = "white";
    snowflake.style.opacity = Math.random();
    snowflake.style.fontSize = Math.random() * 10 + 10 + "px";
    snowflake.style.transition = `transform ${Math.random() * 3 + 2}s linear`;
    
    snowContainer.appendChild(snowflake);

    setTimeout(() => {
      snowflake.style.transform = `translateY(110vh) translateX(${Math.random() * 20 - 10}px)`;
    }, 10);

    setTimeout(() => snowflake.remove(), 5000);
  }, 200);
}
karYagdir();

/* ===== HAVAİ FİŞEK SİSTEMİ ===== */
function havaiFisekPatlat() {
  const renkler = ["#ff0044", "#ffdd00", "#00ffcc", "#ffffff", "#ff00ff"];
  
  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const fisek = document.createElement("div");
      const renk = renkler[Math.floor(Math.random() * renkler.length)];
      
      // Stil ayarları
      Object.assign(fisek.style, {
        position: "fixed",
        left: Math.random() * 80 + 10 + "vw",
        top: Math.random() * 40 + 10 + "vh",
        width: "8px",
        height: "8px",
        borderRadius: "50%",
        boxShadow: `0 0 30px 10px ${renk}, 0 0 50px 15px ${renk}`,
        zIndex: "10000",
        transition: "all 1.6s ease-out"
      });

      document.body.appendChild(fisek);

      // Patlama efekti (büyüme ve kaybolma)
      setTimeout(() => {
        fisek.style.transform = "scale(60)";
        fisek.style.opacity = "0";
      }, 50);

      // Temizlik
      setTimeout(() => fisek.remove(), 3000);
    }, i * 400); // Patlamalar arası süre
  }
}

// 19. anıya tıklandığında çalışması için mevcut kodunu şu şekilde güncelle:
// i === 19 olan yerdeki box.addEventListener içine "havaiFisekPatlat();" satırını ekle