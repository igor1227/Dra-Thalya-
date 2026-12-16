/**
 * Galeria de Resultados Reais
 * Para adicionar novos casos no futuro, basta incluir um novo objeto
 * { src, alt, caption } dentro do array RESULTS_GALLERY abaixo.
 */
const RESULTS_GALLERY = [
  {
    src: "https://i.imgur.com/pOMCRfi.png",
    alt: "Resultado de reabilitação oral com prótese e estética dental — Caso 1",
    caption: "Reabilitação oral planejada para devolver harmonia e função",
  },
  {
    src: "https://i.imgur.com/3ZbnrQG.png",
    alt: "Resultado de reabilitação oral e harmonia do sorriso — Caso 2",
    caption: "Naturalidade de forma, proporção e cor no sorriso",
  },
  {
    src: "https://i.imgur.com/tib2aAv.png",
    alt: "Resultado de reabilitação protética e estética — Caso 3",
    caption: "Acabamento preciso e conforto na mastigação",
  },
];

// ===========================
// Menu Hambúrguer Discreto
// ===========================
const menuToggle = document.getElementById("menu-toggle");
const menuClose = document.getElementById("menu-close");
const drawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerLinks = document.querySelectorAll(".drawer-link");

function openMenu() {
  if (!drawer || !drawerBackdrop || !menuToggle) return;
  drawer.hidden = false;
  drawerBackdrop.hidden = false;
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Fechar menu de navegação");
}

function closeMenu() {
  if (!drawer || !drawerBackdrop || !menuToggle) return;
  drawer.hidden = true;
  drawerBackdrop.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

if (menuClose) {
  menuClose.addEventListener("click", closeMenu);
}

if (drawerBackdrop) {
  drawerBackdrop.addEventListener("click", closeMenu);
}

drawerLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

// ===========================
// Galeria + Lightbox Simples
// ===========================
const galleryContainer = document.getElementById("results-gallery");
const lightbox = document.getElementById("lightbox");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");

let currentIndex = 0;

function renderGallery() {
  if (!galleryContainer) return;
  galleryContainer.innerHTML = "";

  RESULTS_GALLERY.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-card";
    button.dataset.index = String(index);
    button.setAttribute("aria-label", `Ampliar resultado ${index + 1}`);

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;
    img.referrerPolicy = "no-referrer";
    img.loading = "lazy";
    img.onerror = () => {
      button.classList.add("img-fallback");
    };

    const zoomBadge = document.createElement("span");
    zoomBadge.className = "gallery-zoom";
    zoomBadge.setAttribute("aria-hidden", "true");
    zoomBadge.textContent = "Ampliar";

    button.appendChild(img);
    button.appendChild(zoomBadge);

    button.addEventListener("click", () => openLightbox(index));
    galleryContainer.appendChild(button);
  });
}

function updateLightboxView() {
  if (!lightboxImage || !lightboxCaption || !lightboxCounter) return;
  const item = RESULTS_GALLERY[currentIndex];
  if (!item) return;

  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxCaption.textContent = item.caption || "";
  lightboxCounter.textContent = `${currentIndex + 1} / ${RESULTS_GALLERY.length}`;
}

function openLightbox(index) {
  if (!lightbox) return;
  currentIndex = (index + RESULTS_GALLERY.length) % RESULTS_GALLERY.length;
  updateLightboxView();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  if (lightboxClose) {
    lightboxClose.focus();
  }
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function showNext() {
  currentIndex = (currentIndex + 1) % RESULTS_GALLERY.length;
  updateLightboxView();
}

function showPrev() {
  currentIndex = (currentIndex - 1 + RESULTS_GALLERY.length) % RESULTS_GALLERY.length;
  updateLightboxView();
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
if (lightboxNext) lightboxNext.addEventListener("click", showNext);
if (lightboxPrev) lightboxPrev.addEventListener("click", showPrev);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (lightbox && !lightbox.hidden) {
      closeLightbox();
    }
    if (drawer && !drawer.hidden) {
      closeMenu();
    }
  }

  if (lightbox && !lightbox.hidden) {
    if (event.key === "ArrowRight") showNext();
    if (event.key === "ArrowLeft") showPrev();
  }
});

renderGallery();
