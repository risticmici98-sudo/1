(function () {
  const nav = document.querySelector(".nav");
  const menuBtn = document.querySelector(".menu-btn");
  const topbar = document.querySelector(".topbar");
  const statusEl = document.querySelector("[data-status]");

  function setHead() {
    const h = (topbar ? topbar.offsetHeight : 0) + (nav ? nav.offsetHeight : 0);
    document.documentElement.style.setProperty("--head", h + "px");
  }
  setHead();
  addEventListener("resize", setHead);

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  addEventListener("scroll", () => {
    if (nav) nav.classList.toggle("is-compact", scrollY > 8);
  }, { passive: true });

  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav-links a")];
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  function hoursNow() {
    const n = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Belgrade" }));
    const day = n.getDay();
    const mins = n.getHours() + n.getMinutes() / 60;
    const open = day === 0 ? null : day === 6 ? [9, 15] : [9, 19];
    if (open && mins >= open[0] && mins < open[1]) {
      return { open: true, text: "Otvoreno danas do " + open[1] + "h" };
    }
    if (day === 0 || (day === 6 && mins >= 15)) {
      return { open: false, text: day === 0 ? "Nedeljom ne radimo" : "Sada ne radimo · Ponedeljak u 9h" };
    }
    if (open && mins < open[0]) return { open: false, text: "Sada ne radimo · Otvaramo u " + open[0] + "h" };
    return { open: false, text: "Sada ne radimo · Sutra u 9h" };
  }
  if (statusEl) {
    const s = hoursNow();
    statusEl.textContent = s.text;
    statusEl.parentElement.classList.toggle("is-open", s.open);
  }

  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const body = [
        "Ime: " + (data.get("ime") || ""),
        "Telefon: " + (data.get("telefon") || ""),
        "Email: " + (data.get("email") || ""),
        "Tema: " + (data.get("tema") || ""),
        "",
        data.get("poruka") || ""
      ].join("\n");
      location.href = "mailto:office@supervetplus.rs?subject=" + encodeURIComponent("Upit — Supervet Plus") + "&body=" + encodeURIComponent(body);
    });
  }
})();
