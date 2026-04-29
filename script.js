// ===============================
// CYBERDEV SAFE SCRIPT (FIXED + UPDATED)
// ===============================

document.addEventListener("DOMContentLoaded", () => {

  // ---------- Typing Effect ----------
  const typingElement = document.getElementById("typing");

  if (typingElement) {
    const text = "Hi, I'm CyberDev — Fullstack Developer";
    let i = 0;

    function type() {
      if (i < text.length) {
        typingElement.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 60);
      }
    }

    type();
  }


  // ---------- Smooth Scroll ----------
  document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });


  // ---------- Navbar Scroll Effect ----------
  const header = document.querySelector("header");

  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.style.background = "rgba(5,5,5,0.95)";
        header.style.boxShadow = "0 0 20px rgba(0,228,121,0.2)";
      } else {
        header.style.background = "rgba(5,5,5,0.8)";
        header.style.boxShadow = "none";
      }
    });
  }


  // ---------- Button Click Animation ----------
  document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.style.transform = "scale(0.95)";
      setTimeout(() => {
        btn.style.transform = "scale(1)";
      }, 150);
    });
  });


  // ===============================
  // SOCIAL ICON CLICK EFFECT (FIXED)
  // ===============================
  document.querySelectorAll(".icon").forEach(icon => {
    icon.addEventListener("click", () => {
      icon.style.transform = "scale(0.85)";
      setTimeout(() => {
        icon.style.transform = "scale(1)";
      }, 150);
    });
  });


  // ---------- Console ----------
  console.log("%cCYBERDEV LOADED 🚀", "color:#00e479;font-size:14px;font-weight:bold;");
});
