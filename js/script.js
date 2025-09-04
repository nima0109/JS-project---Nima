// Åbn/luk menu på mobil
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) navLinks.classList.toggle('active');
}

// Vælg elementer til login-modal
const loginBtn = document.querySelector('.login-btn');
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const closeBtn = document.querySelector('.close-btn');

// Funktion til at åbne/lukke modal
function openModal() {
  if (!modal || !overlay) return;
  modal.classList.add('show');
  overlay.style.display = 'block';
}

function closeModal() {
  if (!modal || !overlay) return;
  modal.classList.remove('show');
  overlay.style.display = 'none';
}

// Event listeners
if (loginBtn) loginBtn.addEventListener('click', openModal);
if (closeBtn) closeBtn.addEventListener('click', closeModal);
if (overlay) overlay.addEventListener('click', closeModal);

// Luk med Escape-tasten
document.addEventListener('keydown', (e) => {
  if (e.key === "Escape" && modal && modal.classList.contains('show')) {
    closeModal();
  }
});

// === Produkt slider ===
const productContainer = document.getElementById("productContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Pile (beskyt mod null, ellers stopper hele filen)
if (nextBtn && productContainer) {
  nextBtn.addEventListener("click", () => {
    productContainer.scrollBy({ left: 300, behavior: "smooth" });
  });
}
if (prevBtn && productContainer) {
  prevBtn.addEventListener("click", () => {
    productContainer.scrollBy({ left: -300, behavior: "smooth" });
  });
}

// Træk med musen (kør kun hvis container findes)
if (productContainer) {
  let isDown = false;
  let startX;
  let scrollLeft;

  productContainer.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX - productContainer.offsetLeft;
    scrollLeft = productContainer.scrollLeft;
  });
  productContainer.addEventListener("mouseleave", () => {
    isDown = false;
  });
  productContainer.addEventListener("mouseup", () => {
    isDown = false;
  });
  productContainer.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - productContainer.offsetLeft;
    const walk = (x - startX) * 2;
    productContainer.scrollLeft = scrollLeft - walk;
  });
}

// === Favorit-knapper (max 3 aktive) + scope eksempel ===
const favoriteButtons = document.querySelectorAll(".favorite-btn");
let favoriteCount = 0; // global variabel

// Objekt til at holde styr på favoritter
const favoritter = {
  max: 3,
  valgte: [],

  toggleFavorit(id) {
    if (this.valgte.includes(id)) {
      // fjern favorit
      this.valgte = this.valgte.filter(f => f !== id);
    } else {
      if (this.valgte.length < this.max) {
        this.valgte.push(id);
      } else {
        alert("Du kan kun vælge op til 3 favoritter!");
        return; // stop hvis vi har nået max
      }
    }
    console.log("Valgte favoritter:", this.valgte);
  }
};

// Funktion med lokal scope
function updateFavoriteCount() {
  let localMessage = "Opdaterer favoritter (lokal variabel)";
  console.log(localMessage); // virker kun her
  return document.querySelectorAll(".favorite-btn.active").length;
}

// Eventlisteners til knapperne
favoriteButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    // Tjek om vi er ved at aktivere eller deaktivere denne knap
    const willActivate = !btn.classList.contains("active");

    if (willActivate) {
      if (favoritter.valgte.length >= favoritter.max) {
        alert("Du kan kun vælge op til 3 favoritter!");
        return; // stop hvis der allerede er 3
      }
    }

    // Toggle CSS-klassen
    btn.classList.toggle("active");

    // Opdater favoritter via objektet
    favoritter.toggleFavorit(index);

    // Brug funktion med lokal variabel til at tælle
    favoriteCount = updateFavoriteCount();

    console.log("Antal valgte (global variabel):", favoriteCount);

    // Eksempel på blok-scope
    if (favoriteCount === 0) {
      let msg = "Ingen favoritter valgt (blok scope)";
      console.log(msg); // virker her
    }
    // console.log(msg); // ❌ virker ikke uden for if-blokken
  });
});