/* ==========================================================================
   Central Site Configuration & Shared Navigation / Footer
   Edit SITE_CONFIG below once to update your links across EVERY page.
   ========================================================================== */

window.SITE_CONFIG = {
  fullName: "Muhammad Yaseen Khan",
  credentials: "PharmD",
  affiliation: "Qurtuba University of Science & Information Technology",
  location: "Khyber Pakhtunkhwa, Pakistan",
  email: "your.email@qurtuba.edu.pk", // <-- Replace with your real academic/business email
  googleScholar: "https://scholar.google.com/", // <-- Replace with your Google Scholar profile URL
  orcid: "https://orcid.org/", // <-- Replace with your ORCID URL
  linkedin: "https://www.linkedin.com/", // <-- Replace with your LinkedIn profile URL
  github: "https://github.com/Muhammad-Yaseen-Khan",
  cvPath: "CV.pdf"
};

(function () {
  const cfg = window.SITE_CONFIG;
  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  const navItems = [
    { label: "Home", href: "index.html" },
    { label: "Research & Publications", href: "research.html" },
    { label: "Medical Writing", href: "services.html" },
    // Uncomment the line below once you create blog.html with real published articles:
    // { label: "Blog", href: "blog.html" },
    { label: "Contact", href: "contact.html" }
  ];

  // Render Shared Header
  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    const linksHtml = navItems
      .map((item) => {
        const isActive =
          currentPage === item.href ||
          (currentPage === "" && item.href === "index.html");
        return `<li><a href="${item.href}" class="${isActive ? "active" : ""}">${item.label}</a></li>`;
      })
      .join("");

    headerEl.className = "site-header";
    headerEl.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="brand" aria-label="${cfg.fullName} Home">
          <span class="brand-mark">MYK</span>
          <span>
            <span class="brand-name">${cfg.fullName}</span>
            <span class="brand-sub">${cfg.credentials} · Researcher &amp; Medical Writer</span>
          </span>
        </a>

        <button class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="primary-nav">
          Menu
        </button>

        <nav aria-label="Primary">
          <ul class="nav-links" id="primary-nav">
            ${linksHtml}
            <li class="nav-cta">
              <a href="${cfg.cvPath}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener">CV (PDF)</a>
            </li>
          </ul>
        </nav>
      </div>
    `;

    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
  }

  // Render Shared Footer
  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    const year = new Date().getFullYear();
    footerEl.className = "site-footer";
    footerEl.innerHTML = `
      <div class="container footer-inner">
        <div>
          <strong style="font-family: var(--font-serif); font-size: 1.05rem;">${cfg.fullName}, ${cfg.credentials}</strong>
          <p class="footer-copy">${cfg.affiliation} · ${cfg.location}</p>
          <p class="footer-copy">© ${year} ${cfg.fullName}. Hosted on GitHub Pages.</p>
        </div>
        <ul class="footer-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="research.html">Research</a></li>
          <li><a href="services.html">Medical Writing</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="${cfg.googleScholar}" target="_blank" rel="noopener">Google Scholar</a></li>
          <li><a href="${cfg.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a href="${cfg.github}" target="_blank" rel="noopener">GitHub</a></li>
        </ul>
      </div>
    `;
  }

  // Hydrate dynamic data-config links across pages
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (!key) return;
    if (key === "email") {
      el.setAttribute("href", `mailto:${cfg.email}`);
      if (el.hasAttribute("data-show-email")) {
        el.textContent = cfg.email;
      }
    } else if (cfg[key]) {
      el.setAttribute("href", cfg[key]);
    }
  });

  // Global Toast Helper
  let toastEl = document.getElementById("site-toast");
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.id = "site-toast";
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
  }

  window.showToast = function (msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  };

  window.copyText = async function (text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      window.showToast(successMsg || "Copied to clipboard.");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      window.showToast(successMsg || "Copied to clipboard.");
    }
  };
})();
