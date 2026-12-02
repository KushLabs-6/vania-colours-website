window.VC_CMS = {
  defaults: {
    heroSub: "Jamaican conscious roots-rock reggae singer, songwriter, cultural ambassador, and philanthropist. Hailing from Kingston 17 & St. Catherine, Vania carries messages of spiritual clarity, universal love, and unshakeable purpose.",
    quote: "\"My mission has never changed. I create music that heals, uplifts and reminds people of who they are and where they come from.\"",
    bookUrl: "https://brand-jamaica-ambassadors.onrender.com/vania-colours",
    phone: "+1 (876) 235-6884",
    videos: [
      { title: "Vania Colours Live Performance", url: "https://www.youtube.com/embed/DrdhpPWWPqo", type: "youtube" }
    ],
    releases: [
      { title: "Rasta Pickney", tag: "Featured Single", desc: "Empowering anthem for the next generation & heritage, inspired by Bob Marley's \"War\"." },
      { title: "Principles & Orders", tag: "Single", desc: "Featured on the Flashover Riddim (Anaves Music & Sabolius)." },
      { title: "Reggae Neva Gon Stop (EP)", tag: "EP", desc: "Produced under Clean Way Records™ — authentic live roots-rock reggae." },
      { title: "No Love & Life is a Struggle (2026 Drops)", tag: "2026", desc: "Conscious tracks speaking to truth, social equity, survival, and faith." },
      { title: "Vania Colours × Gem Shadow", tag: "Collab", desc: "Elite international combination single & video premiere recorded in Canada." }
    ],
    gallery: [
      { src: "assets/vania-portrait-1.jpg", cap: "Vania Colours — Press Portrait" },
      { src: "assets/vania-portrait-2.jpg", cap: "The ReggaeQueen" },
      { src: "assets/canada-tour.png", cap: "Canadian Promotional Tour" },
      { src: "assets/dubplates.jpg", cap: "Custom Dubplates & Specials" },
      { src: "assets/global-impact.jpg", cap: "Global Run PAC — Cultural Ambassador" },
      { src: "assets/vania-portrait-3.jpg", cap: "Editorial Feature" },
      { src: "assets/vania-portrait-4.jpg", cap: "Roots & Culture" },
      { src: "assets/epk-sheet.jpg", cap: "Official EPK One-Sheet" }
    ]
  },
  load() {
    try {
      const saved = localStorage.getItem("vc_cms_data");
      if (saved) return { ...this.defaults, ...JSON.parse(saved) };
    } catch (_) {}
    return JSON.parse(JSON.stringify(this.defaults));
  },
  save(data) {
    localStorage.setItem("vc_cms_data", JSON.stringify(data));
  }
};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const r = await fetch("vania-content.json", { cache: "no-store" });
    if (r.ok && !localStorage.getItem("vc_cms_data")) {
      window.VC_CMS.save(await r.json());
    }
  } catch (_) {}

  const cms = window.VC_CMS.load();
  const heroSubEl = document.querySelector(".hero-sub");
  if (heroSubEl && document.getElementById("music") && cms.heroSub) heroSubEl.textContent = cms.heroSub;
  const quoteEl = document.querySelector(".quote-block");
  if (quoteEl && document.getElementById("press") && cms.quote) quoteEl.textContent = cms.quote;

  const relList = document.querySelector(".release-list");
  if (relList && cms.releases) {
    relList.innerHTML = cms.releases.map((r, i) => `
      <div class="release-item">
        <div><strong>${r.title}</strong><p>${r.desc}</p></div>
        <span class="tag ${i % 3 === 0 ? "tag-gold" : i % 3 === 1 ? "tag-green" : "tag-red"}">${r.tag}</span>
      </div>`).join("");
  }

  const vidShell = document.querySelector(".video-shell");
  if (vidShell && cms.videos && cms.videos.length) {
    const v = cms.videos[0];
    if (v.type === "file") {
      vidShell.innerHTML = `<video src="${v.url}" controls style="width:100%;height:100%;object-fit:cover;"></video>`;
    } else {
      vidShell.innerHTML = `<iframe src="${v.url}" title="${v.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    }
  }

  const galGrid = document.querySelector(".gallery-grid");
  if (galGrid && cms.gallery) {
    galGrid.innerHTML = cms.gallery.map(g => `
      <div class="gallery-item" data-lightbox="${g.src}">
        <img src="${g.src}" alt="${g.cap}" loading="lazy" />
        <div class="gallery-cap">${g.cap}</div>
      </div>`).join("");
  }

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  if (lightbox && lightboxImg) {
    document.body.addEventListener("click", (e) => {
      const el = e.target.closest("[data-lightbox]");
      if (!el) return;
      const src = el.getAttribute("data-lightbox") || el.querySelector("img")?.src;
      if (src) {
        lightboxImg.src = src;
        lightbox.classList.add("open");
      }
    });
    const closeLb = () => lightbox.classList.remove("open");
    if (lightboxClose) lightboxClose.addEventListener("click", closeLb);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLb(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = orig), 1600);
      } catch (_) {}
    });
  });
});
