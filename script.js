/* ============================================================
   LA CASONA DEL RETIRO — script.js (vanilla JS)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- WHATSAPP ---------- */
  var WA_PHONE = "5491135718034";
  var WA_MESSAGES = {
    reserva: "Hola La Casona del Retiro, quiero consultar disponibilidad para hacer una reserva.",
    eventos: "Hola La Casona del Retiro, quiero consultar disponibilidad para un evento/cumpleaños/reunión.",
    delivery: "Hola La Casona del Retiro, quiero consultar por delivery o take away.",
    carta: "Hola La Casona del Retiro, quiero consultar por la carta y disponibilidad."
  };
  function waLink(message) {
    return "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(message);
  }
  // Asignar hrefs a todos los botones data-wa
  document.querySelectorAll(".js-wa").forEach(function (el) {
    var key = el.getAttribute("data-wa");
    var msg = WA_MESSAGES[key] || WA_MESSAGES.reserva;
    el.setAttribute("href", waLink(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* Logos ya exportados con transparencia — sin procesamiento JS necesario */

  /* ============================================================
     DATA DE LA CARTA
     ============================================================ */
  // item: [nombre, precio|null, descripcion|null]
  var CARTA = [
    /* ── 1. MENÚ EJECUTIVO / MENÚ DEL DÍA ── */
    {
      id: "ejecutivo", label: "Menú del día", title: "Menú ejecutivo / Menú del día",
      groups: [
        { items: [
          ["Entrada + Principal + Postre o Café + Bebida", "$26.000"],
          ["Plato + Bebida", "$19.000"]
        ]},
        { note: "10% de descuento abonando en efectivo en toda la carta · Cubierto $1.500" },
        { sub: "Entradas a elección", items: [
          ["Empanada de carne frita", null],
          ["Croquetas de vegetales y crema de remolacha", null],
          ["Bastoncitos de muzzarella con fileto y pesto", null],
          ["Matambre arrollado casero con alioli", null]
        ]},
        { sub: "Plato del día a elección", items: [
          ["Ensalada Caesar de pollo", null, "Lechuga, croutons de panceta y pan, salsa caesar, pollito grillado y parmesano."],
          ["Milanesa de ternera o de pollo", null, "Napolitana por $4.000 más."],
          ["Pollito", null, "Grillado al limón."],
          ["Filet de merluza", null, "A la romana."],
          ["Churrasquito de cuadril", null, "250 g."],
          ["Bondiolita grillada", null, "Al limón."],
          ["Wok de vegetales con arroz yamaní", null, "Berenjena, zanahoria, zapallito, morrón y brotes de soja."],
          ["Ñoquis de papa", null],
          ["Ravioles", null, "De ricota y verdura o jamón y ricota."]
        ]},
        { sub: "Guarniciones a elección", items: [
          ["Papas fritas", null], ["Ensalada de verdes", null], ["Tomate y semillas", null],
          ["Puré de papa", null], ["Puré de calabaza", null], ["Vegetales grillados", null]
        ]},
        { sub: "Salsas a elección", items: [
          ["Fileto", null], ["Bolognesa", null], ["Rosa", null], ["Blanca", null], ["Verdeo", null]
        ]},
        { sub: "Postres a elección", items: [
          ["Flan con dulce de leche o crema", null],
          ["Queso y dulce", null],
          ["Panqueque de dulce de leche o manzana", null],
          ["Café", null]
        ]}
      ]
    },
    /* ── 2. CARTA RÁPIDA ── */
    {
      id: "rapida", label: "Carta rápida", title: "Carta rápida",
      groups: [
        { sub: "Empanadas", items: [
          ["Carne clásica", "$2.500"], ["Cebolla y queso", "$2.500"], ["Capresse", "$2.500"],
          ["Verduras", "$2.500"], ["Pollo", "$2.500"], ["Humita", "$2.500"], ["Jamón y queso", "$2.500"],
          ["Carne cortada a cuchillo", "$3.000"], ["Bondiola y provolone", "$3.000"], ["Calabresa", "$3.000"]
        ]},
        { sub: "Para llevar", items: [
          ["6 empanadas clásicas", "$14.000"], ["12 empanadas", "$25.000"]
        ]},
        { sub: "Pizzas", items: [
          ["Muzzarella", "$16.000"], ["Jamón y morrones", "$20.000"], ["Fugazzeta", "$20.000"],
          ["Napolitana", "$20.000"], ["Calabresa", "$24.000"], ["Rúcula y jamón crudo", "$24.000"],
          ["Hongos y provolone", "$24.000"]
        ]},
        { sub: "Sándwiches", items: [
          ["Cheeseburger", "$14.000", "Medallón de 120 g con dressing de la casa. Acompañada de papas fritas."],
          ["Burger XL", "$18.000", "Doble medallón de 120 g con doble cheddar y panceta, en pan de papa con dressing de la casa. Acompañada de papas fritas."],
          ["Milanesa clásica", "$14.000", "Milanesa de ternera o pollo con lechuga y tomate en pan alemán. Acompañada de papas fritas."],
          ["Milanesa completa", "$18.000", "Milanesa de ternera o pollo con lechuga, tomate, cheddar y jamón en pan alemán. Acompañada de papas fritas."],
          ["Sándwich de matambre arrollado casero", "$16.000", "Con lechuga, tomate y alioli. Acompañada de papas fritas."]
        ]},
        { note: "Cubierto $1.500" }
      ]
    },
    /* ── 3. CARTA PRINCIPAL ── */
    {
      id: "principal", label: "Carta principal", title: "Carta principal",
      groups: [
        { sub: "Entradas", items: [
          ["Bastones de muzzarella", "$9.000", "Con salsa fileto y pesto."],
          ["Croquetas de espinaca", "$9.000", "Con crema de remolacha."],
          ["Matambre arrollado", "$14.000", "Casero con alioli."],
          ["Rabas", "$28.000", "Con salsa de lima."]
        ]},
        { sub: "Principales", items: [
          ["Sorrentinos de calabaza y muzzarella", "$24.000"],
          ["Matambrito de cerdo", "$25.000", "Con salsa cítrica."],
          ["Salmón rosado", "$29.000", "Con croute de pistacho."],
          ["Bife de chorizo grillado de 400 g", "$29.000"]
        ]},
        { sub: "Guarniciones", items: [
          ["Papas fritas", "$6.000"], ["Puré de calabaza", "$6.000"],
          ["Puré de papas", "$6.000"], ["Vegetales grillados", "$8.000"]
        ]},
        { sub: "Salsas", items: [
          ["Fileto", null], ["Bolognesa", null], ["Rosa", null], ["Blanca", null], ["Verdeo", null]
        ]},
        { sub: "Postres", items: [
          ["Helado de americana", "$7.000"],
          ["Flan mixto", "$9.000"],
          ["Panqueque dulce de leche", "$9.000"],
          ["Panqueque de manzana", "$9.000"],
          ["Queso y dulce", "$9.000"],
          ["Helado con frutos rojos", "$12.000"],
          ["Tiramisú", "$12.000"],
          ["Brownie con helado", "$14.000"],
          ["Crumble de manzana con helado", "$14.000"]
        ]}
      ]
    },
    /* ── 4. BEBIDAS, CAFETERÍA Y MENÚ INFANTIL ── */
    {
      id: "bebidas", label: "Bebidas & cafetería", title: "Bebidas, cafetería y menú infantil",
      groups: [
        { sub: "Bebidas sin alcohol", items: [
          ["Agua 500 cc", "$3.000"], ["Agua saborizada 500 cc", "$4.000"], ["Gaseosas 500 cc", "$4.000"],
          ["Jugo natural de naranja", "$4.500"],
          ["Limonada con menta y jengibre 1 litro", "$10.000"],
          ["Limonada con frutos rojos 1 litro", "$12.000"]
        ]},
        { sub: "Cervezas", items: [
          ["Lata de Andes 473 cc", "$6.000"], ["Stella 473 cc", "$7.000"],
          ["Stella 0%", "$7.000"], ["Stella Artois de litro", "$13.000"]
        ]},
        { sub: "Aperitivos", items: [
          ["Cynar con pomelo", "$8.000"], ["Campari", "$8.000"],
          ["Fernet con Coca", "$8.000"], ["Gin Tonic", "$8.000"]
        ]},
        { sub: "Cafetería", items: [
          ["Pocillo", "$3.000"], ["Té", "$3.000"], ["Jarrito", "$3.500"],
          ["Doble / café con leche", "$4.000"], ["Cappuccino", "$5.000"], ["Caramel macchiato", "$5.000"]
        ]},
        { sub: "Menú infantil", items: [
          ["Ñoquis con salsa", "$18.000"],
          ["Milanesa con papas fritas", "$18.000"],
          ["Nuggets con puré de papas", "$18.000"]
        ]},
        { note: "Menú infantil incluye bocha de helado y bebida de 500 cc." }
      ]
    },
    /* ── 5. VINOTECA ── */
    {
      id: "vinoteca", label: "Vinoteca", title: "Vinoteca",
      groups: [
        { sub: "Malbec", items: [
          ["Copa", "$7.000"],
          ["Portillo — Salentein", "$12.000"],
          ["Finca Gabriel — Jorge Rubio", "$13.000"],
          ["Conejo Verde — Falasco Wines", "$13.000"],
          ["Los Haroldos Reserva — Falasco Wines", "$14.000"],
          ["Killka — Salentein", "$15.000"],
          ["Lorca Fantasía — Mauricio Lorca", "$18.000"],
          ["Privado Oasis Sur — Jorge Rubio", "$21.000"],
          ["Ferus — Falasco Wines", "$22.000"],
          ["Salentein Reserva — Salentein", "$24.000"],
          ["Foster Finca Los Barrancos — Enrique Foster", "$27.000"],
          ["Hermandad — Falasco Wines", "$38.000"]
        ]},
        { sub: "Otras cepas", items: [
          ["Los Haroldos Cabernet Franc — Falasco Wines", "$14.000"],
          ["Killka Cabernet — Salentein", "$15.000"],
          ["Chateau Subsónico Malbec Ancellotta — Falasco Wines", "$20.000"],
          ["Privado Oasis Sur Cabernet Franc — Jorge Rubio", "$21.000"],
          ["Privado Oasis Sur Pinot Noir — Jorge Rubio", "$21.000"],
          ["Fausto Malbec Cabernet Franc — Falasco Wines", "$26.000"],
          ["Numina Gran Corte — Salentein", "$26.000"],
          ["Mauricio Lorca Natural Franc Malbec — Mauro Lorca", "$30.000"],
          ["Hermandad Merlot — Falasco Wines", "$38.000"],
          ["WHS Hermandad Cabernet Franc — Falasco Wines", "$49.000"]
        ]},
        { sub: "Blancos y rosados", items: [
          ["Copa", "$7.000"],
          ["Portillo Chardonnay — Salentein", "$12.000"],
          ["Finca Gabriel Chardonnay — Jorge Rubio", "$13.000"],
          ["Finca Gabriel Dulce — Jorge Rubio", "$13.000"],
          ["Conejo Verde Blanc de Blancs — Falasco Wines", "$13.000"],
          ["Conejo Verde Rosé — Falasco Wines", "$13.000"],
          ["Los Haroldos Blanco — Falasco Wines", "$14.000"],
          ["Privado Oasis Sur Chardonnay — Jorge Rubio", "$21.000"],
          ["Antonieta Rosé — Falasco Wines", "$26.000"]
        ]},
        { sub: "Espumantes", items: [
          ["Finca Gabriel Extra Brut — Jorge Rubio", "$19.000"],
          ["Lois Blanc de Blancs Espumante — Enrique Foster", "$30.000"],
          ["Hermandad — Falasco Wines", "$32.000"]
        ]}
      ]
    }
  ];

  /* ---------- RENDER DE ITEMS / GRUPOS ---------- */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function renderItem(item) {
    var name = escapeHtml(item[0]);
    var price = item[1];
    var desc = item[2];
    var html = '<div class="menu-item"><div class="mi-main"><span class="mi-name">' + name + "</span>";
    if (price) {
      html += '<span class="mi-lead"></span>';
      html += '<span class="mi-price">' + escapeHtml(price) + "</span>";
    }
    html += "</div>";
    if (desc) html += '<p class="mi-desc">' + escapeHtml(desc) + "</p>";
    html += "</div>";
    return html;
  }
  function renderGroups(groups) {
    var html = "";
    groups.forEach(function (g) {
      if (g.sub) html += '<h4 class="carta-sub">' + escapeHtml(g.sub) + "</h4>";
      if (g.items) g.items.forEach(function (it) { html += renderItem(it); });
      if (g.note) html += '<p class="carta-note">' + escapeHtml(g.note) + "</p>";
    });
    return html;
  }

  /* ============================================================
     TABS DE LA CARTA DESTACADA
     ============================================================ */
  var tabsWrap = document.getElementById("cartaTabs");
  var contentWrap = document.getElementById("cartaContent");

  if (tabsWrap && contentWrap) {
    CARTA.forEach(function (cat, i) {
      var btn = document.createElement("button");
      btn.className = "carta-tab" + (i === 2 ? " active" : "");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === 2 ? "true" : "false");
      btn.dataset.cat = cat.id;
      btn.textContent = cat.label;
      tabsWrap.appendChild(btn);
    });

    function showTab(id) {
      var cat = CARTA.find(function (c) { return c.id === id; });
      if (!cat) return;
      contentWrap.innerHTML = '<div class="carta-panel-group">' + renderGroups(cat.groups) + "</div>";
      tabsWrap.querySelectorAll(".carta-tab").forEach(function (t) {
        var on = t.dataset.cat === id;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
    }
    /* ── Carta colapsable: empieza cerrada ── */
    var cartaFrame = document.querySelector(".carta-frame");
    var cartaTeaser = document.createElement("div");
    cartaTeaser.className = "carta-teaser";
    cartaTeaser.innerHTML =
      '<img src="assets/logo-casona-transparent.png" alt="" class="carta-teaser-logo" aria-hidden="true" />' +
      '<p class="carta-teaser-cats">Menú del día &nbsp;&bull;&nbsp; Pizzas &nbsp;&bull;&nbsp; Empanadas &nbsp;&bull;&nbsp; Sándwiches &nbsp;&bull;&nbsp; Vinoteca &nbsp;&bull;&nbsp; Postres</p>' +
      '<p class="carta-teaser-hint">Seleccioná una categoría arriba o hacé clic para ver la carta completa</p>';
    if (cartaFrame) cartaFrame.appendChild(cartaTeaser);

    var cartaExpandBtn = document.createElement("button");
    cartaExpandBtn.className = "carta-expand-btn";
    cartaExpandBtn.type = "button";
    cartaExpandBtn.innerHTML = '<span class="carta-expand-ic">▾</span> Ver carta completa';
    if (cartaFrame) cartaFrame.appendChild(cartaExpandBtn);

    var cartaOpen = false;
    function toggleCarta(open) {
      cartaOpen = open;
      if (cartaFrame) cartaFrame.classList.toggle("carta-collapsed", !open);
      cartaExpandBtn.innerHTML = open
        ? '<span class="carta-expand-ic carta-expand-ic--up">▴</span> Cerrar carta'
        : '<span class="carta-expand-ic">▾</span> Ver carta completa';
    }
    toggleCarta(false); // empieza colapsada

    cartaExpandBtn.addEventListener("click", function () { toggleCarta(!cartaOpen); });

    tabsWrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".carta-tab");
      if (btn) {
        if (!cartaOpen) toggleCarta(true);
        showTab(btn.dataset.cat);
      }
    });
    showTab(CARTA[2].id);
  }

  /* ============================================================
     MODAL CARTA COMPLETA
     ============================================================ */
  var modal = document.getElementById("cartaModal");
  var modalBody = document.getElementById("modalBody");
  var openCartaBtn = document.getElementById("openCarta");
  var lastFocused = null;

  function buildFullMenu() {
    if (!modalBody || modalBody.dataset.built) return;
    var html = "";
    CARTA.forEach(function (cat) {
      html += '<section class="modal-cat"><h3 class="modal-cat-title">' + escapeHtml(cat.title) + "</h3>" +
        renderGroups(cat.groups) + "</section>";
    });
    modalBody.innerHTML = html;
    modalBody.dataset.built = "1";
  }

  function lockScroll() { document.body.classList.add("no-scroll"); }
  function unlockScroll() {
    if (!modal || !modal.classList.contains("open")) {
      if (!lightbox || !lightbox.classList.contains("open")) {
        document.body.classList.remove("no-scroll");
      }
    }
  }

  function openModal() {
    if (!modal) return;
    buildFullMenu();
    lastFocused = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    lockScroll();
    var c = modal.querySelector(".modal-close");
    if (c) c.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    unlockScroll();
    if (lastFocused) lastFocused.focus();
  }
  if (openCartaBtn) openCartaBtn.addEventListener("click", openModal);
  if (modal) {
    modal.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }

  /* ============================================================
     HEADER STICKY
     ============================================================ */
  var header = document.getElementById("header");
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ============================================================
     MENÚ MOBILE
     ============================================================ */
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");
  var overlay = document.getElementById("overlay");

  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");
    if (overlay) overlay.hidden = false;
    if (navToggle) navToggle.setAttribute("aria-expanded", "true");
    lockScroll();
  }
  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    if (overlay) overlay.hidden = true;
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    unlockScroll();
  }
  if (navToggle) navToggle.addEventListener("click", function () {
    mobileMenu.classList.contains("open") ? closeMenu() : openMenu();
  });
  if (overlay) overlay.addEventListener("click", closeMenu);
  var menuClose = document.getElementById("menuClose");
  if (menuClose) menuClose.addEventListener("click", closeMenu);
  if (mobileMenu) mobileMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });

  /* ============================================================
     SMOOTH SCROLL (compensando header) + ESCAPE
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (modal && modal.classList.contains("open")) closeModal();
      else if (lightbox && lightbox.classList.contains("open")) closeLightbox();
      else if (mobileMenu && mobileMenu.classList.contains("open")) closeMenu();
    }
  });

  /* ============================================================
     REVEAL ON SCROLL
     ============================================================ */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ============================================================
     SCROLLSPY (link activo en nav desktop)
     ============================================================ */
  var navLinks = document.querySelectorAll(".nav-desktop .nav-link");
  var spyMap = {};
  navLinks.forEach(function (l) {
    var id = l.getAttribute("href").slice(1);
    var sec = document.getElementById(id);
    if (sec) spyMap[id] = l;
  });
  var spySections = Object.keys(spyMap).map(function (id) { return document.getElementById(id); });
  if ("IntersectionObserver" in window && spySections.length) {
    var spyObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove("active"); });
          var link = spyMap[en.target.id];
          if (link) link.classList.add("active");
        }
      });
    }, { threshold: 0.4, rootMargin: "-30% 0px -50% 0px" });
    spySections.forEach(function (s) { spyObs.observe(s); });
  }

  /* ============================================================
     FORMULARIO DE EVENTOS -> WHATSAPP
     ============================================================ */
  var evForm = document.getElementById("evForm");
  if (evForm) {
    evForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var tipo = (document.getElementById("evTipo").value || "").trim();
      var personas = (document.getElementById("evPersonas").value || "").trim();
      var fecha = (document.getElementById("evFecha").value || "").trim();

      var fechaTxt = fecha;
      if (fecha) {
        var p = fecha.split("-");
        if (p.length === 3) fechaTxt = p[2] + "/" + p[1] + "/" + p[0];
      }

      var msg = "Hola La Casona del Retiro, quiero consultar disponibilidad para un evento." +
        " Tipo de evento: " + (tipo || "—") + "." +
        " Cantidad de personas: " + (personas || "a confirmar") + "." +
        " Fecha tentativa: " + (fechaTxt || "a confirmar") + ".";
      window.open(waLink(msg), "_blank", "noopener");
    });
  }

  /* ============================================================
     LIGHTBOX GALERÍA
     ============================================================ */
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var galItems = Array.prototype.slice.call(document.querySelectorAll(".gal-item"));
  var lbIndex = 0;
  var lbLastFocused = null;

  function setLb(i) {
    if (!galItems.length) return;
    lbIndex = (i + galItems.length) % galItems.length;
    var btn = galItems[lbIndex];
    var src = btn.getAttribute("data-full");
    var cap = btn.getAttribute("data-cap") || "";
    lbImg.setAttribute("src", src);
    lbImg.setAttribute("alt", cap);
    lbCap.textContent = cap;
  }
  function openLightbox(i) {
    if (!lightbox) return;
    lbLastFocused = document.activeElement;
    setLb(i);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    lockScroll();
    var c = lightbox.querySelector(".lb-close");
    if (c) c.focus();
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    unlockScroll();
    if (lbLastFocused) lbLastFocused.focus();
  }
  galItems.forEach(function (btn, i) {
    btn.addEventListener("click", function () { openLightbox(i); });
  });
  if (lightbox) {
    lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".lb-prev").addEventListener("click", function () { setLb(lbIndex - 1); });
    lightbox.querySelector(".lb-next").addEventListener("click", function () { setLb(lbIndex + 1); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "ArrowLeft") setLb(lbIndex - 1);
    else if (e.key === "ArrowRight") setLb(lbIndex + 1);
  });

  /* ---------- AÑO EN FOOTER (opcional, sin romper si no existe) ---------- */
})();
