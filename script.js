let menuBar = document.getElementById("menuBar");
let menuIcon = document.querySelector("#menuBar span");
let menuOpen = false;
let mobileMenu = document.getElementById("mobileMenu");
let navbar = document.querySelector("nav");
let logo = document.querySelector(".logo");

// Enhanced mobile menu functionality with smooth animations
menuBar.addEventListener("click", () => {
  if (!menuOpen) {
    menuIcon.textContent = "close";
    mobileMenu.style.display = "flex";
    // Use setTimeout to ensure display: flex is applied before adding the show class
    setTimeout(() => {
      mobileMenu.classList.add("show");
    }, 10);
    navbar.style.background = "white";
    menuOpen = true;
  } else {
    mobileMenu.classList.remove("show");
    // Wait for animation to complete before hiding
    setTimeout(() => {
      mobileMenu.style.display = "none";
    }, 300);
    menuIcon.textContent = "add_2";
    navbar.style.background = "#e9ecff";
    menuOpen = false;
  }

  // Logo vibration effect
  logo.classList.add("vibrate");
  setTimeout(() => {
    logo.classList.remove("vibrate");
  }, 300);
});

// Close mobile menu when clicking outside (optional enhancement)
document.addEventListener("click", (e) => {
  if (menuOpen && !navbar.contains(e.target)) {
    mobileMenu.classList.remove("show");
    setTimeout(() => {
      mobileMenu.style.display = "none";
    }, 300);
    menuIcon.textContent = "add_2";
    navbar.style.background = "#e9ecff";
    menuOpen = false;
  }
});
