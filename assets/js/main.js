(function () {
  const prefix = window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/") ? "" : "";
  const header = document.querySelector("[data-site-header]");
  if (header) {
    header.innerHTML = `
      <div class="topbar"><div class="container topbar-inner"><span>Fictional showroom presentation</span><span><a href="tel:+910000000000">+91 00000 00000</a> &nbsp; | &nbsp; <a href="mailto:info@poojastoredemo.example">info@poojastoredemo.example</a></span></div></div>
      <div class="nav container">
        <a class="brand" href="index.html" aria-label="Pooja Store home"><span class="brand-mark">ॐ</span><span>Pooja Store</span></a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Toggle navigation">☰</button>
        <ul class="nav-links">
          <li><a href="index.html">Home</a></li>
          <li class="nav-dropdown"><button class="nav-toggle" type="button">Collections ▾</button><ul class="dropdown"><li><a href="collections.html">All Collections</a></li><li><a href="daily-pooja-essentials.html">Daily Pooja Essentials</a></li><li><a href="brass-collection.html">Brass Collection</a></li><li><a href="pooja-accessories.html">Pooja Accessories</a></li></ul></li>
          <li><a href="daily-pooja-essentials.html">Pooja Essentials</a></li>
          <li class="nav-dropdown"><button class="nav-toggle" type="button">Festival Collections ▾</button><ul class="dropdown"><li><a href="festival-collections.html">All Festivals</a></li><li><a href="diwali-collection.html">Diwali</a></li><li><a href="ganesh-chaturthi-collection.html">Ganesh Chaturthi</a></li><li><a href="navratri-collection.html">Navratri</a></li><li><a href="wedding-pooja-essentials.html">Wedding Pooja</a></li></ul></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a class="btn" href="contact.html">Enquire Now</a></li>
        </ul>
      </div>`;
  }
  const footer = document.querySelector("[data-site-footer]");
  if (footer) {
    footer.innerHTML = `
      <div class="footer-grid container">
        <div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark">ॐ</span><span>Pooja Store</span></a><p>A fictional traditional pooja showroom presentation for exploring devotional essentials and curated festival collections.</p></div>
        <div><h3>Explore</h3><ul><li><a href="collections.html">Product Collections</a></li><li><a href="daily-pooja-essentials.html">Pooja Essentials</a></li><li><a href="brass-collection.html">Brass Collection</a></li><li><a href="pooja-accessories.html">Pooja Accessories</a></li></ul></div>
        <div><h3>Collections</h3><ul><li><a href="festival-collections.html">Festivals</a></li><li><a href="diwali-collection.html">Diwali</a></li><li><a href="ganesh-chaturthi-collection.html">Ganesh Chaturthi</a></li><li><a href="wedding-pooja-essentials.html">Wedding Pooja</a></li></ul></div>
        <div><h3>Contact</h3><ul><li>Plot 00, Demo Avenue</li><li>Hyderabad, Telangana, India</li><li><a href="tel:+910000000000">+91 00000 00000</a></li><li><a href="mailto:info@poojastoredemo.example">info@poojastoredemo.example</a></li></ul></div>
      </div>
      <div class="footer-bottom container"><span>© 2026 Pooja Store. Demo website.</span><span><a href="faq.html">FAQ</a> &nbsp; <a href="gallery.html">Gallery</a> &nbsp; <a href="contact.html">Enquiry</a></span></div>`;
  }
  if (!document.querySelector(".whatsapp")) {
    const whatsapp = document.createElement("a");
    whatsapp.className = "whatsapp";
    whatsapp.href = "https://wa.me/910000000000";
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener";
    whatsapp.setAttribute("aria-label", "Enquire About Pooja Products");
    whatsapp.textContent = "◉";
    document.body.appendChild(whatsapp);
  }
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    });

    document.querySelectorAll(".nav-dropdown .nav-toggle").forEach((toggle) => {
      toggle.addEventListener("click", (event) => {
        if (window.innerWidth <= 980) {
          event.preventDefault();
          toggle.closest(".nav-dropdown").classList.toggle("open");
        }
      });
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }

  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((faq) => faq.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
      button.setAttribute("aria-expanded", String(!wasOpen));
    });
  });

  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const image = lightbox.querySelector("img");
    const items = Array.from(document.querySelectorAll("[data-lightbox]"));
    let current = 0;
    const show = (index) => {
      current = (index + items.length) % items.length;
      image.src = items[current].dataset.full || items[current].querySelector("img").src;
      image.alt = items[current].querySelector("img")?.alt || "Gallery image";
    };
    items.forEach((item, index) => item.addEventListener("click", () => {
      show(index);
      lightbox.classList.add("open");
    }));
    lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.classList.remove("open"));
    lightbox.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
    lightbox.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.classList.remove("open");
    });
    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("open")) return;
      if (event.key === "Escape") lightbox.classList.remove("open");
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  const form = document.querySelector("[data-enquiry-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;
      const required = form.querySelectorAll("[required]");
      required.forEach((field) => {
        const error = field.parentElement.querySelector(".field-error");
        let message = "";
        if (!field.value.trim()) message = "This field is required.";
        else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) message = "Enter a valid email address.";
        else if (field.name === "phone" && field.value.replace(/\D/g, "").length < 10) message = "Enter a valid 10-digit phone number.";
        if (error) error.textContent = message;
        field.setAttribute("aria-invalid", String(Boolean(message)));
        if (message) valid = false;
      });
      if (valid) {
        const feedback = form.querySelector(".form-feedback");
        feedback.textContent = "Thank you. This is a frontend demo; your enquiry has not been sent to a backend.";
        feedback.classList.add("show");
        form.reset();
      }
    });
  }
})();
