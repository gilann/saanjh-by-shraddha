(function () {
  const data = window.SAANJH;
  if (!data) return;

  const waBase = "https://wa.me/" + data.contact.whatsappDigits;
  const greeting =
    "Hello Shraddha, I found Saanjh by Shraddha and would love to talk about a booking.";

  function waLink(text) {
    return waBase + "?text=" + encodeURIComponent(text || greeting);
  }

  function iconSvg(name) {
    const icons = {
      heart:
        '<svg class="c-why__icon" viewBox="0 0 36 36" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M18 30s-10-6.4-13.2-12A7.4 7.4 0 0 1 18 10.5 7.4 7.4 0 0 1 31.2 18C28 23.6 18 30 18 30z"/></svg>',
      leaf:
        '<svg class="c-why__icon" viewBox="0 0 36 36" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M8 26c8-2 14-8 18-18-10 2-18 8-18 18z"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M11 23c4-3 8-6 13-8"/></svg>',
      detail:
        '<svg class="c-why__icon" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="18" cy="18" r="2.2" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="1.4" d="M18 6v4M18 26v4M6 18h4M26 18h4"/></svg>',
      gift:
        '<svg class="c-why__icon" viewBox="0 0 36 36" aria-hidden="true"><rect x="7" y="16" width="22" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M7 16h22M18 16v14M18 16c-3-6-8-6-8-2s4 5 8 2c4 3 8 2 8-2s-5-4-8 2z"/></svg>',
    };
    return icons[name] || icons.heart;
  }

  document.getElementById("about-story").textContent = data.about.personalStory;

  const servicesEl = document.getElementById("services-grid");
  servicesEl.innerHTML = data.services
    .map(function (s) {
      const items = s.items.map(function (i) {
        return "<li>" + i + "</li>";
      }).join("");
      const cta =
        s.action === "book"
          ? '<button class="btn btn--primary" type="button" data-open="booking">' +
            s.cta +
            "</button>"
          : '<a class="btn btn--ghost" href="' + s.href + '">' + s.cta + "</a>";
      return (
        '<article class="c-card reveal"><h3>' +
        s.title +
        "</h3><ul>" +
        items +
        "</ul>" +
        cta +
        "</article>"
      );
    })
    .join("");

  const filtersEl = document.getElementById("gallery-filters");
  const cats = ["All"].concat(data.galleryFilters);
  filtersEl.innerHTML = cats
    .map(function (c, i) {
      return (
        '<button type="button" role="tab" data-filter="' +
        c +
        '"' +
        (i === 0 ? ' class="is-active"' : "") +
        ">" +
        c +
        "</button>"
      );
    })
    .join("");

  const galleryEl = document.getElementById("gallery-grid");

  function renderGallery(filter) {
    const items = data.gallery.filter(function (g) {
      return filter === "All" || g.category === filter;
    });
    galleryEl.innerHTML = items
      .map(function (g) {
        return (
          '<figure class="c-gallery__item" data-category="' +
          g.category +
          '"><img src="' +
          g.src +
          '" alt="' +
          g.alt +
          '" loading="lazy" /><figcaption>' +
          g.category +
          "</figcaption></figure>"
        );
      })
      .join("");
  }

  renderGallery("All");

  filtersEl.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;
    filtersEl.querySelectorAll("button").forEach(function (b) {
      b.classList.remove("is-active");
    });
    btn.classList.add("is-active");
    renderGallery(btn.getAttribute("data-filter"));
  });

  const productsEl = document.getElementById("products-grid");
  productsEl.innerHTML = data.products
    .map(function (p) {
      return (
        '<article class="c-product reveal"><img src="' +
        p.image +
        '" alt="' +
        p.alt +
        '" loading="lazy" /><div class="c-product__body"><h3>' +
        p.name +
        "</h3><p>" +
        p.description +
        '</p><p class="c-product__price">' +
        p.price +
        '</p><button class="btn btn--primary" type="button" data-open="enquire" data-product="' +
        p.name +
        '">Enquire</button></div></article>'
      );
    })
    .join("");

  const whyEl = document.getElementById("why-grid");
  whyEl.innerHTML = data.why
    .map(function (w) {
      return (
        '<article class="c-why__card reveal">' +
        iconSvg(w.icon) +
        "<h3>" +
        w.title +
        "</h3><p>" +
        w.text +
        "</p></article>"
      );
    })
    .join("");

  const tEl = document.getElementById("testimonials-grid");
  tEl.innerHTML = data.testimonials
    .map(function (t) {
      return (
        '<article class="c-testimonial reveal"><q>' +
        t.quote +
        "</q><footer><strong>" +
        t.name +
        "</strong> · " +
        t.meta +
        "</footer></article>"
      );
    })
    .join("");

  const igEl = document.getElementById("ig-grid");
  igEl.innerHTML = data.instagram
    .map(function (g) {
      return (
        '<a href="' +
        data.contact.instagramUrl +
        '" target="_blank" rel="noopener noreferrer"><img src="' +
        g.src +
        '" alt="' +
        g.alt +
        '" loading="lazy" /></a>'
      );
    })
    .join("");

  document.getElementById("contact-list").innerHTML =
    "<li>Location: " +
    data.contact.city +
    "</li><li>WhatsApp: <a href='" +
    waLink() +
    "' target='_blank' rel='noopener'>" +
    data.contact.phoneDisplay +
    "</a></li><li>Email: <a href='mailto:" +
    data.contact.email +
    "'>" +
    data.contact.email +
    "</a></li><li>Instagram: <a href='" +
    data.contact.instagramUrl +
    "' target='_blank' rel='noopener noreferrer'>@" +
    data.contact.instagramHandle +
    "</a></li>";

  document.getElementById("btn-whatsapp").href = waLink();
  document.getElementById("footer-wa").href = waLink();
  document.getElementById("ig-follow").href = data.contact.instagramUrl;

  /* Sticky hamburger */
  const nav = document.querySelector(".c-nav");
  const toggle = document.querySelector(".c-nav__toggle");
  const menu = document.getElementById("site-menu");

  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  toggle.addEventListener("click", function () {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMenu();
  });

  /* Smooth offset handled by CSS scroll-padding */

  /* Modals */
  const bookingModal = document.getElementById("modal-booking");
  const enquireModal = document.getElementById("modal-enquire");
  let lastFocus = null;

  function resetForm(form) {
    const success = form.querySelector(".c-form__success");
    if (success) success.hidden = true;
    form.querySelectorAll("input, select, textarea, button[type='submit']").forEach(function (el) {
      el.disabled = false;
    });
  }

  function trapFocus(e, panel) {
    if (e.key !== "Tab") return;
    const focusable = panel.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const list = Array.prototype.filter.call(focusable, function (el) {
      return !el.disabled && el.offsetParent !== null;
    });
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openModal(el) {
    lastFocus = document.activeElement;
    el.hidden = false;
    document.body.classList.add("modal-open");
    const form = el.querySelector("form");
    if (form) resetForm(form);
    el.querySelector(".c-modal__panel").focus();
  }

  function closeModal(el) {
    el.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus();
  }

  function closeAny() {
    if (!bookingModal.hidden) closeModal(bookingModal);
    if (!enquireModal.hidden) closeModal(enquireModal);
  }

  document.addEventListener("click", function (e) {
    const opener = e.target.closest("[data-open]");
    if (opener) {
      const which = opener.getAttribute("data-open");
      if (which === "booking") openModal(bookingModal);
      if (which === "enquire") {
        openModal(enquireModal);
        document.getElementById("eq-product").value =
          opener.getAttribute("data-product") || "";
      }
      closeMenu();
    }
    if (e.target.closest("[data-close]")) {
      closeAny();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAny();
    const openModalEl = !bookingModal.hidden
      ? bookingModal
      : !enquireModal.hidden
        ? enquireModal
        : null;
    if (openModalEl) trapFocus(e, openModalEl.querySelector(".c-modal__panel"));
  });

  function serialize(form) {
    const fd = new FormData(form);
    const lines = [];
    fd.forEach(function (value, key) {
      lines.push(key + ": " + value);
    });
    return lines.join("\n");
  }

  function handleSubmit(form, prefix) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const message = prefix + "\n\n" + serialize(form);
      const url = waLink(message);
      const success = form.querySelector(".c-form__success");
      const follow = success.querySelector(".whatsapp-followup");
      follow.href = url;
      success.hidden = false;
      form.querySelectorAll("input, select, textarea, button[type='submit']").forEach(function (el) {
        el.disabled = true;
      });
      window.open(url, "_blank", "noopener");
    });
  }

  handleSubmit(
    document.getElementById("booking-form"),
    "Mehndi booking request — Saanjh by Shraddha"
  );
  handleSubmit(
    document.getElementById("enquire-form"),
    "Crochet enquiry — Saanjh by Shraddha"
  );
  handleSubmit(
    document.getElementById("custom-form"),
    "Custom order enquiry — Saanjh by Shraddha"
  );

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });
  }
})();
