// --- Gallery Items Database ---
const GALLERY_ITEMS = [
  {
    id: "joyce-lima",
    creator: "Joyce Lima de Sousa Fabri",
    type: "video",
    src: "assets/Joyce Lima de Sousa Fabri.mp4"
  },
  {
    id: "hallison-paz",
    creator: "Hallison Paz",
    type: "image",
    src: "assets/vini_hexa.jpg"
  },
  {
    id: "jony-lan-cyber",
    creator: "Jony Lan",
    type: "image",
    src: "assets/cyber_canarinho.jpg"
  },
  {
    id: "rafael-ramos",
    creator: "Rafael de Araújo Ramos",
    type: "image",
    src: "assets/Rafael de Araújo Ramos.png"
  },
  {
    id: "jony-lan-selfie",
    creator: "Jony Lan",
    type: "image",
    src: "assets/selfie_canarinho.jpg"
  },
  {
    id: "ahirton-lopes",
    creator: "Ahirton Lopes",
    type: "video",
    src: "assets/Ahirton Lopes.mp4"
  },
  {
    id: "gerson-viergutz",
    creator: "Gerson Viergutz",
    type: "image",
    src: "assets/image (1).png"
  },
  {
    id: "allan-pscheidt",
    creator: "Allan Pscheidt",
    type: "image",
    src: "assets/stadium_future.png"
  },
  {
    id: "felipe-correa",
    creator: "Felipe Corrêa",
    type: "image",
    src: "assets/robot_player.png"
  }
];

// --- App State ---
let currentLightboxIndex = -1;

// --- DOM Elements ---
const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lightboxMedia = document.getElementById("lightboxMedia");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
const lightboxNextBtn = document.getElementById("lightboxNextBtn");

// --- Initialize App ---
function init() {
  renderGallery();
  setupEventListeners();
}

// --- Render Gallery Grid ---
function renderGallery() {
  galleryGrid.innerHTML = "";

  GALLERY_ITEMS.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "gallery-card glass-panel";
    card.addEventListener("click", () => openLightbox(index));

    let mediaHTML = "";
    if (item.type === "video") {
      mediaHTML = `
        <video class="gallery-media" muted loop playsinline>
          <source src="${item.src}" type="video/mp4">
        </video>
        <div class="video-indicator">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style="width: 24px; height: 24px;">
            <path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd" />
          </svg>
        </div>
      `;
    } else {
      mediaHTML = `
        <img class="gallery-media" src="${item.src}" alt="Criado por ${item.creator}" loading="lazy">
      `;
    }

    card.innerHTML = `
      <div class="media-container">
        ${mediaHTML}
      </div>
      <div class="card-details">
        <span class="creator-label">Prompt por</span>
        <span class="creator-name">${item.creator}</span>
      </div>
    `;

    // Video play/pause on hover (desktop only)
    if (item.type === "video") {
      card.addEventListener("mouseenter", () => {
        const video = card.querySelector("video");
        if (video) video.play().catch(() => {});
      });
      card.addEventListener("mouseleave", () => {
        const video = card.querySelector("video");
        if (video) {
          video.pause();
          video.currentTime = 0;
        }
      });
    }

    galleryGrid.appendChild(card);
  });
}

// --- Setup Event Listeners ---
function setupEventListeners() {
  lightboxCloseBtn.addEventListener("click", closeLightbox);
  lightboxPrevBtn.addEventListener("click", showPrev);
  lightboxNextBtn.addEventListener("click", showNext);
  
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });
}

// --- Lightbox Functions ---
function openLightbox(index) {
  currentLightboxIndex = index;
  const item = GALLERY_ITEMS[index];
  if (!item) return;

  lightbox.classList.add("active");
  document.body.style.overflow = "hidden"; // Disable scroll

  updateLightboxContent(item);
}

function updateLightboxContent(item) {
  lightboxMedia.innerHTML = "";

  if (item.type === "video") {
    const video = document.createElement("video");
    video.src = item.src;
    video.controls = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    lightboxMedia.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = `Criado por ${item.creator}`;
    lightboxMedia.appendChild(img);
  }

  lightboxCaption.textContent = `Prompt por ${item.creator}`;
}

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = ""; // Re-enable scroll
  lightboxMedia.innerHTML = ""; // Stop video playback
}

function showPrev() {
  if (GALLERY_ITEMS.length <= 1) return;
  currentLightboxIndex = (currentLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightboxContent(GALLERY_ITEMS[currentLightboxIndex]);
}

function showNext() {
  if (GALLERY_ITEMS.length <= 1) return;
  currentLightboxIndex = (currentLightboxIndex + 1) % GALLERY_ITEMS.length;
  updateLightboxContent(GALLERY_ITEMS[currentLightboxIndex]);
}

// Start app
document.addEventListener("DOMContentLoaded", init);
