// Navigation toggle for mobile, theme toggle, contact handling, simple booking persistence
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}
(function () {
  const hamburger = document.getElementById("hamburger");
  const mainNav = document.getElementById("mainNav");
  let mobileMenu;

  function openMobileMenu() {
    mobileMenu = document.createElement("div");
    mobileMenu.className = "mobile-nav";
    mobileMenu.innerHTML = `
      <button id="closeMenu" style="align-self:flex-end">✕</button>
      <a href="index.html#home">Home</a>
      <a href="index.html#dest">Destinations</a>
      <a href="index.html#service">Services</a>
      <a href="gallery.html">Gallery</a>
      <a href="booking.html">Booking</a>
      <a href="index.html#contact">Contact</a>
    `;
    document.body.appendChild(mobileMenu);
    document
      .getElementById("closeMenu")
      .addEventListener("click", closeMobileMenu);
  }

  function closeMobileMenu() {
    if (mobileMenu) {
      mobileMenu.remove();
      mobileMenu = null;
    }
  }

  hamburger &&
    hamburger.addEventListener("click", function () {
      if (!mobileMenu) openMobileMenu();
      else closeMobileMenu();
    });

  // Theme toggle (persist in localStorage)
  const themeToggle = document.getElementById("themeToggle");
  const current = localStorage.getItem("site-theme") || "light";
  if (current === "dark")
    document.documentElement.setAttribute("data-theme", "dark");
  themeToggle &&
    themeToggle.addEventListener("click", function () {
      const theme =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      document.documentElement.setAttribute(
        "data-theme",
        theme === "dark" ? "dark" : ""
      );
      localStorage.setItem("site-theme", theme);
    });

  // Contact form handler (demo)
  window.handleContact = function (e) {
    e.preventDefault();
    const f = e.target;
    const data = {
      name: f.name.value,
      email: f.email.value,
      phone: f.phone.value,
      message: f.message.value,
      date: new Date().toISOString(),
    };
    // For demo we store contact messages in localStorage
    const msgs = JSON.parse(localStorage.getItem("contact_msgs") || "[]");
    msgs.push(data);
    localStorage.setItem("contact_msgs", JSON.stringify(msgs));
    alert("Message sent — thank you!");
    f.reset();
  };
})();
