const yearNode = document.getElementById("year");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const navAnchors = document.querySelectorAll(".nav-links a");
const revealNodes = document.querySelectorAll(".reveal");
const sectionNodes = document.querySelectorAll("main section[id]");
const profilePhoto = document.getElementById("profilePhoto");
const portraitFallback = document.getElementById("portraitFallback");
const circuitImage = document.getElementById("circuitImage");
const circuitFallback = document.getElementById("circuitFallback");

if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navAnchors.forEach((anchor) => {
    anchor.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }
    if (!target.closest(".nav")) {
      navLinks.classList.remove("open");
    }
  });
}

const themeStorageKey = "weikun-theme";

function getTheme() {
  return document.body.dataset.theme === "dark" ? "dark" : "light";
}

function setTheme(theme) {
  if (theme === "dark") {
    document.body.dataset.theme = "dark";
  } else {
    document.body.removeAttribute("data-theme");
  }
  localStorage.setItem(themeStorageKey, theme);
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "Light Theme" : "Dark Theme";
  }
}

const savedTheme = localStorage.getItem(themeStorageKey);
if (savedTheme === "light" || savedTheme === "dark") {
  setTheme(savedTheme);
} else {
  setTheme("light");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = getTheme() === "light" ? "dark" : "light";
    setTheme(next);
  });
}

if (profilePhoto) {
  const candidates = [
    "qdqasdasadqw",
    "qdqasdasadqw.jpg",
    "qdqasdasadqw.jpeg",
    "qdqasdasadqw.png",
    "qdqasdasadqw.webp",
    "profile.jpg",
    "profile.jpeg",
    "profile.png",
    "avatar.jpg",
    "avatar.jpeg",
    "avatar.png",
    "me.jpg",
    "me.jpeg",
    "me.png",
    "photo.jpg",
    "photo.jpeg",
    "photo.png"
  ];

  let index = 0;
  const tryNext = () => {
    if (index >= candidates.length) {
      profilePhoto.style.display = "none";
      if (portraitFallback) {
        portraitFallback.style.display = "grid";
      }
      return;
    }
    profilePhoto.src = candidates[index];
    index += 1;
  };

  profilePhoto.addEventListener("load", () => {
    if (portraitFallback) {
      portraitFallback.style.display = "none";
    }
  });

  profilePhoto.addEventListener("error", tryNext);
  if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
    if (portraitFallback) {
      portraitFallback.style.display = "none";
    }
  } else {
    tryNext();
  }
}

if (circuitImage) {
  const circuitCandidates = [
    "efficient-circuit.png",
    "efficient-circuit.jpg",
    "efficient-circuit.jpeg",
    "efficient-circuit.webp",
    "inefficient-circuit.png",
    "inefficient-circuit.jpg",
    "inefficient-circuit.jpeg",
    "inefficient-circuit.webp",
    "efficient-or-inefficient-circuit.png",
    "efficient-or-inefficient-circuit.jpg",
    "efficient-or-inefficient-circuit.jpeg",
    "efficient_or_inefficient_circuit.png",
    "efficient_or_inefficient_circuit.jpg",
    "efficient_or_inefficient_circuit.jpeg",
    "efficient and inefficient circuit.png",
    "efficient and inefficient circuit.jpg",
    "efficient and inefficient circuit.jpeg",
    "effieient-or-ineffcient-circuit.png",
    "effieient-or-ineffcient-circuit.jpg",
    "effieient-or-ineffcient-circuit.jpeg",
    "effieient or in effcient circuit.png",
    "effieient or in effcient circuit.jpg",
    "effieient or in effcient circuit.jpeg",
    "circuit.png",
    "circuit.jpg",
    "circuit.jpeg",
    "circuit-compare.png",
    "circuit-compare.jpg",
    "circuit-comparison.png",
    "circuit-comparison.jpg"
  ];

  let circuitIndex = 0;
  const tryNextCircuit = () => {
    if (circuitIndex >= circuitCandidates.length) {
      circuitImage.style.display = "none";
      if (circuitFallback) {
        circuitFallback.style.display = "block";
      }
      return;
    }
    circuitImage.src = circuitCandidates[circuitIndex];
    circuitIndex += 1;
  };

  circuitImage.addEventListener("load", () => {
    if (circuitFallback) {
      circuitFallback.style.display = "none";
    }
    circuitImage.style.display = "block";
  });

  circuitImage.addEventListener("error", tryNextCircuit);
  if (circuitImage.complete && circuitImage.naturalWidth > 0) {
    if (circuitFallback) {
      circuitFallback.style.display = "none";
    }
  } else {
    tryNextCircuit();
  }
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealNodes.forEach((node) => revealObserver.observe(node));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      const currentId = entry.target.getAttribute("id");
      navAnchors.forEach((anchor) => {
        const isActive = anchor.getAttribute("href") === `#${currentId}`;
        anchor.classList.toggle("active", isActive);
      });
    });
  },
  {
    rootMargin: "-35% 0px -50% 0px",
    threshold: 0
  }
);

sectionNodes.forEach((section) => sectionObserver.observe(section));
