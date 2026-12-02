// ============================================================================
// NYRA (@le_r951g) — INTERACTIVE LOGIC, I18N, LUAU LAB & DISCORD BRIEF BUILDER
// ============================================================================

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  let currentLang = "fr";
  let currentFilter = "all";
  let currentCurrency = "robux";
  let currentSnippetIndex = 0;
  let activeModalProject = null;

  // ---------- Translations ----------
  const I18N = {
    fr: {
      "nav.skills": "Spécialités",
      "nav.projects": "Projets",
      "nav.lab": "Luau Lab",
      "nav.pricing": "Tarifs",
      "nav.contact": "Contact",
      "hero.statusOpen": "Commissions Ouvertes — Disponible",
      "hero.statusLimited": "Places Limitées — Me contacter",
      "hero.statusClosed": "Commissions Fermées temporairement",
      "hero.greeting": "Salut, moi c'est",
      "hero.roleScript": "Scripter Luau",
      "hero.roleBuild": "Builder & Map Designer",
      "hero.desc":
        "Je conçois des <strong>maps immersives</strong> et des <strong>systèmes Luau optimisés</strong> sur Roblox Studio. De l'architecture d'un lobby à la logique serveur anti-exploit, je transforme tes idées en expériences fluides et mémorables.",
      "hero.ctaProjects": "Explorer mes projets",
      "hero.ctaDiscord": "Discord : nyra.92",
      "hero.ctaRoblox": "Roblox : @le_r951g",
      "skills.kicker": "// DOUBLE COMPÉTENCE",
      "skills.title": "Code propre & Maps immersives",
      "skills.subtitle":
        "Avoir un développeur qui maîtrise à la fois le Building et le Scripting Luau évite les frictions entre le design et le gameplay.",
      "skills.scriptTitle": "Scripting Luau",
      "skills.scriptDesc":
        "Systèmes robustes, modulaires et pensés pour la performance multijoueur avec validation serveur stricte.",
      "skills.s1": "Systèmes de combat, compétences, combos & VFX répliqués",
      "skills.s2": "DataStores sécurisés (ProfileService / Session Locking)",
      "skills.s3": "Architecture OOP / Modulaire en Luau typé (<code>--!strict</code>)",
      "skills.s4": "Boutiques, inventaires, quêtes, leaderboards & UI animées",
      "skills.s5": "Protection Anti-Exploit & logique 100% Server-Authoritative",
      "skills.buildTitle": "Building & Map Design",
      "skills.buildDesc":
        "Des environnements lisibles, atmosphériques et optimisés pour offrir une identité visuelle marquante à ton jeu.",
      "skills.b1": "Lobbies, arènes PvP, hubs multijoueurs & maps open-world",
      "skills.b2": "Directions variées : Cyberpunk, Fantasy, Low-Poly, Semi-Réaliste",
      "skills.b3": "Mise en lumière avancée (Future Lighting, Atmosphere, PBR)",
      "skills.b4": "Level Design orienté gameplay (lignes de vue, flow, collisions)",
      "skills.b5": "Optimisation stricte (StreamingEnabled, LOD, réduction de parts)",
      "skills.stack": "STACK & OUTILS :",
      "projects.kicker": "// RÉALISATIONS",
      "projects.title": "Projets & Showcases",
      "projects.subtitle":
        "Sélection de maps et de systèmes Roblox. Clique sur une carte pour consulter les détails techniques.",
      "projects.filterAll": "Tous",
      "projects.filterScript": "Scripting Luau",
      "projects.filterBuild": "Building / Maps",
      "projects.filterFull": "Build + Script",
      "projects.viewDetails": "Voir les détails",
      "lab.kicker": "// QUALITÉ DU CODE",
      "lab.title": "Luau Code Lab",
      "lab.subtitle":
        "Un aperçu concret de ma façon de structurer mes scripts Roblox : lisibles, typés et prêts pour la production.",
      "lab.copy": "Copier",
      "pricing.kicker": "// COMMISSIONS",
      "pricing.title": "Tarifs & Formules",
      "pricing.subtitle":
        "Tarifs indicatifs ajustés selon la complexité de ton projet. Devis gratuit et rapide sur Discord.",
      "pricing.popular": "POPULAIRE",
      "pricing.cta": "Choisir cette formule",
      "process.p1Title": "Discussion & Brief",
      "process.p1Desc":
        "Tu m'expliques ton idée sur Discord (<code>nyra.92</code>) avec références, taille de map ou systèmes voulus.",
      "process.p2Title": "Devis & Acompte",
      "process.p2Desc":
        "On valide ensemble le prix, les délais et un acompte de démarrage (30% à 50% selon le projet).",
      "process.p3Title": "Previews en continu",
      "process.p3Desc":
        "Je t'envoie régulièrement des captures, vidéos ou liens de test privé pour ajuster les détails.",
      "process.p4Title": "Livraison & Suivi",
      "process.p4Desc":
        "Paiement final puis livraison propre (<code>.rbxl</code> / <code>.rbxm</code>) avec support post-livraison inclus.",
      "tos.t1":
        "<strong>Paiements acceptés :</strong> Robux (Group Funds ou Gamepass +30% taxe Roblox) & PayPal.",
      "tos.t2":
        "<strong>Confidentialité :</strong> Aucun asset ni script n'est revendu à d'autres clients après livraison.",
      "contact.kicker": "// ME CONTACTER",
      "contact.title": "Lançons ton projet Roblox",
      "contact.subtitle":
        "Tu as besoin d'une map qui en jette ou d'un système Luau solide ? Ajoute-moi sur Discord ou utilise le générateur de brief ci-contre pour me contacter directement.",
      "contact.copy": "Copier",
      "brief.title": "Générateur de Brief Discord",
      "brief.subtitle":
        "Remplis ces champs pour générer un message prêt à envoyer à <strong>nyra.92</strong>.",
      "brief.typeLabel": "Type de mission",
      "brief.budgetLabel": "Budget estimé",
      "brief.deadlineLabel": "Délai souhaité",
      "brief.userLabel": "Ton pseudo Roblox / Discord",
      "brief.detailsLabel": "Détails du projet",
      "brief.preview": "APERÇU DU MESSAGE DISCORD",
      "brief.copyBtn": "Copier le brief pour Discord (nyra.92)",
      "modal.highlights": "Points techniques clés",
      "modal.cta": "Commander un projet similaire",
      "footer.copy": "© 2026 Nyra — Portfolio Développeur Roblox.",
      "toast.discordCopied": "Pseudo Discord copié : nyra.92 !",
      "toast.codeCopied": "Extrait Luau copié dans le presse-papiers !",
      "toast.briefCopied": "Brief copié ! Colle-le en DM à nyra.92 sur Discord."
    },
    en: {
      "nav.skills": "Specialties",
      "nav.projects": "Projects",
      "nav.lab": "Luau Lab",
      "nav.pricing": "Pricing",
      "nav.contact": "Contact",
      "hero.statusOpen": "Commissions Open — Available",
      "hero.statusLimited": "Limited Slots — Reach Out",
      "hero.statusClosed": "Commissions Temporarily Closed",
      "hero.greeting": "Hey, I'm",
      "hero.roleScript": "Luau Scripter",
      "hero.roleBuild": "Builder & Map Designer",
      "hero.desc":
        "I build <strong>immersive maps</strong> and <strong>optimized Luau systems</strong> in Roblox Studio. From lobby art direction to server-authoritative anti-exploit gameplay, I turn ideas into smooth, memorable experiences.",
      "hero.ctaProjects": "Explore my projects",
      "hero.ctaDiscord": "Discord: nyra.92",
      "hero.ctaRoblox": "Roblox: @le_r951g",
      "skills.kicker": "// DUAL SPECIALTY",
      "skills.title": "Clean Code & Immersive Maps",
      "skills.subtitle":
        "Working with a developer skilled in both Building and Luau Scripting removes all friction between world design and gameplay.",
      "skills.scriptTitle": "Luau Scripting",
      "skills.scriptDesc":
        "Modular, scalable systems engineered for multiplayer performance and strict server validation.",
      "skills.s1": "Combat systems, abilities, combos & client-replicated VFX",
      "skills.s2": "Secure DataStores (ProfileService / Session Locking)",
      "skills.s3": "OOP / Modular architecture in typed Luau (<code>--!strict</code>)",
      "skills.s4": "Shops, inventories, quests, leaderboards & animated UIs",
      "skills.s5": "Anti-Exploit protection & 100% Server-Authoritative logic",
      "skills.buildTitle": "Building & Map Design",
      "skills.buildDesc":
        "Readable, atmospheric, and optimized environments that give your Roblox experience a standout visual identity.",
      "skills.b1": "Lobbies, PvP arenas, multiplayer hubs & open-world maps",
      "skills.b2": "Versatile styles: Cyberpunk, Fantasy, Low-Poly, Semi-Realistic",
      "skills.b3": "Advanced lighting & mood (Future Lighting, Atmosphere, PBR)",
      "skills.b4": "Gameplay-first level design (sightlines, flow, clean collisions)",
      "skills.b5": "Strict FPS optimization (StreamingEnabled, LOD, part budgeting)",
      "skills.stack": "STACK & TOOLS:",
      "projects.kicker": "// SHOWCASE",
      "projects.title": "Featured Projects",
      "projects.subtitle":
        "A curated selection of Roblox maps and gameplay systems. Click any card to inspect technical details.",
      "projects.filterAll": "All",
      "projects.filterScript": "Luau Scripting",
      "projects.filterBuild": "Building / Maps",
      "projects.filterFull": "Build + Script",
      "projects.viewDetails": "Inspect details",
      "lab.kicker": "// CODE QUALITY",
      "lab.title": "Luau Code Lab",
      "lab.subtitle":
        "A direct look at how I structure production-ready Roblox scripts: readable, typed, and secure.",
      "lab.copy": "Copy",
      "pricing.kicker": "// COMMISSIONS",
      "pricing.title": "Pricing & Packages",
      "pricing.subtitle":
        "Starting estimates tailored to your project scope. Reach out on Discord for a fast, free quote.",
      "pricing.popular": "POPULAR",
      "pricing.cta": "Select this package",
      "process.p1Title": "Brief & Scope",
      "process.p1Desc":
        "Send your idea on Discord (<code>nyra.92</code>) with references, map size, or required gameplay systems.",
      "process.p2Title": "Quote & Deposit",
      "process.p2Desc":
        "We confirm pricing, delivery timeline, and a starter deposit (30%–50% depending on scope).",
      "process.p3Title": "Live Previews",
      "process.p3Desc":
        "I share regular screenshots, videos, or private test links so we can fine-tune every detail.",
      "process.p4Title": "Delivery & Support",
      "process.p4Desc":
        "Final payment followed by clean delivery (<code>.rbxl</code> / <code>.rbxm</code>) with post-launch bug support.",
      "tos.t1":
        "<strong>Accepted Payments:</strong> Robux (Group Funds or Gamepass +30% Roblox tax) & PayPal.",
      "tos.t2":
        "<strong>Exclusivity:</strong> Your commissioned assets and scripts are never resold to other clients.",
      "contact.kicker": "// GET IN TOUCH",
      "contact.title": "Let's Build Your Roblox Game",
      "contact.subtitle":
        "Need a standout map or rock-solid Luau systems? Add me on Discord or use the brief builder to message me directly.",
      "contact.copy": "Copy",
      "brief.title": "Discord Brief Builder",
      "brief.subtitle":
        "Fill these fields to generate a clean message ready to send to <strong>nyra.92</strong>.",
      "brief.typeLabel": "Commission type",
      "brief.budgetLabel": "Estimated budget",
      "brief.deadlineLabel": "Target deadline",
      "brief.userLabel": "Your Roblox / Discord handle",
      "brief.detailsLabel": "Project details",
      "brief.preview": "DISCORD MESSAGE PREVIEW",
      "brief.copyBtn": "Copy brief for Discord (nyra.92)",
      "modal.highlights": "Key Technical Highlights",
      "modal.cta": "Request a similar project",
      "footer.copy": "© 2026 Nyra — Roblox Developer Portfolio.",
      "toast.discordCopied": "Discord handle copied: nyra.92!",
      "toast.codeCopied": "Luau snippet copied to clipboard!",
      "toast.briefCopied": "Brief copied! Paste it in a DM to nyra.92 on Discord."
    }
  };

  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || key;

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2900);
  }

  async function copyText(text, toastKey) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(t(toastKey));
  }

  // ---------- Commission Status Pill ----------
  function renderCommissionStatus() {
    const pill = document.getElementById("commission-pill");
    const textEl = document.getElementById("commission-pill-text");
    if (!pill || !textEl) return;

    pill.classList.remove("limited", "closed");
    const status = DATA.profile.commissionStatus;
    if (status === "limited") {
      pill.classList.add("limited");
      textEl.textContent = t("hero.statusLimited");
    } else if (status === "closed") {
      pill.classList.add("closed");
      textEl.textContent = t("hero.statusClosed");
    } else {
      textEl.textContent = t("hero.statusOpen");
    }
  }

  // ---------- Stats ----------
  function renderStats() {
    const grid = document.getElementById("stats-grid");
    if (!grid) return;

    grid.innerHTML = DATA.stats
      .map(
        (s) => `
      <div class="stat-card">
        <div class="stat-value" data-target="${s.value}" data-prefix="${s.prefix || ""}" data-suffix="${s.suffix || ""}">
          ${s.prefix || ""}${s.value}${s.suffix || ""}
        </div>
        <div class="stat-label">${s.label[currentLang]}</div>
      </div>`
      )
      .join("");
  }

  function animateCounters() {
    const els = document.querySelectorAll(".stat-value[data-target]");
    els.forEach((el) => {
      const target = Number(el.dataset.target);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = `${prefix}${val}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // ---------- Projects ----------
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      currentFilter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === currentFilter);

    grid.innerHTML = list
      .map(
        (p) => `
      <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="${p.title[currentLang]}">
        <div class="project-thumb">
          <img src="${p.image}" alt="${p.title[currentLang]}" loading="lazy" />
          <span class="project-badge mono">${p.badge[currentLang]}</span>
          <span class="project-year mono">${p.year}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title[currentLang]}</h3>
          <p class="project-summary">${p.summary[currentLang]}</p>
          <div class="project-tags">
            ${p.roles.map((r) => `<span class="project-tag">${r}</span>`).join("")}
          </div>
          <div class="project-card-footer">
            <span>${t("projects.viewDetails")}</span>
            <span>→</span>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // ---------- Project Modal ----------
  function openProjectModal(id) {
    const project = DATA.projects.find((p) => p.id === id);
    if (!project) return;
    activeModalProject = project;

    const modal = document.getElementById("project-modal");
    document.getElementById("modal-img").src = project.image;
    document.getElementById("modal-img").alt = project.title[currentLang];
    document.getElementById("modal-badge").textContent = project.badge[currentLang];
    document.getElementById("modal-title").textContent = project.title[currentLang];
    document.getElementById("modal-year").textContent = project.year;
    document.getElementById("modal-desc").textContent = project.description[currentLang];

    document.getElementById("modal-metrics").innerHTML = project.metrics
      .map(
        (m) => `
      <div class="modal-metric-box">
        <span>${m.label[currentLang]}</span>
        <strong>${m.value}</strong>
      </div>`
      )
      .join("");

    document.getElementById("modal-highlights").innerHTML = project.highlights[currentLang]
      .map((h) => `<li>${h}</li>`)
      .join("");

    document.getElementById("modal-roles").innerHTML = project.roles
      .map((r) => `<span class="project-tag">${r}</span>`)
      .join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeModalProject = null;
  }

  // ---------- Luau Syntax Highlighter ----------
  function highlightLuau(raw) {
    const esc = raw
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Single-pass tokenizer so tags never collide
    const tokenRegex =
      /(--[^\n]*)|("(?:[^"\\]|\\.)*")|\b(local|function|end|if|then|else|elseif|for|in|do|return|not|and|or|export|type)\b|\b(true|false|nil)\b|\b(game|os|task|table|math|Color3|TweenInfo|Players|Lighting|TweenService|ReplicatedStorage|DataStoreService)\b|\b(\d+(?:\.\d+)?)\b/g;

    return esc.replace(
      tokenRegex,
      (match, comment, str, kw, bool, builtin, num) => {
        if (comment) return `<span class="tok-comment">${comment}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        if (kw) return `<span class="tok-kw">${kw}</span>`;
        if (bool) return `<span class="tok-bool">${bool}</span>`;
        if (builtin) return `<span class="tok-fn">${builtin}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        return match;
      }
    );
  }

  function renderLuauLab() {
    const tabsEl = document.getElementById("luau-tabs");
    const tagEl = document.getElementById("luau-tag");
    const descEl = document.getElementById("luau-desc");
    const linesEl = document.getElementById("luau-lines");
    const codeEl = document.getElementById("luau-code");
    if (!tabsEl || !codeEl) return;

    tabsEl.innerHTML = DATA.luauSnippets
      .map(
        (s, idx) => `
      <button class="ide-tab ${idx === currentSnippetIndex ? "active" : ""}" type="button" data-idx="${idx}">
        ${s.filename}
      </button>`
      )
      .join("");

    tabsEl.querySelectorAll(".ide-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentSnippetIndex = Number(btn.dataset.idx);
        renderLuauLab();
      });
    });

    const snippet = DATA.luauSnippets[currentSnippetIndex];
    tagEl.textContent = snippet.tag;
    descEl.textContent = snippet.description[currentLang];

    const lineCount = snippet.code.split("\n").length;
    linesEl.innerHTML = Array.from({ length: lineCount }, (_, i) => i + 1).join("<br>");
    codeEl.innerHTML = highlightLuau(snippet.code);
  }

  // ---------- Pricing ----------
  function renderPricing() {
    const grid = document.getElementById("pricing-grid");
    if (!grid) return;

    grid.innerHTML = DATA.pricing
      .map((plan) => {
        const price = currentCurrency === "robux" ? plan.priceRobux : plan.priceEur;
        return `
      <article class="price-card accent-${plan.accent} ${plan.popular ? "popular" : ""}">
        ${plan.popular ? `<span class="popular-badge">${t("pricing.popular")}</span>` : ""}
        <h3>${plan.title[currentLang]}</h3>
        <p class="price-sub">${plan.subtitle[currentLang]}</p>
        <div class="price-amount-row">
          <span class="price-amount">${price}</span>
          <span class="price-unit">${plan.unit[currentLang]}</span>
        </div>
        <ul class="price-features">
          ${plan.features[currentLang].map((f) => `<li>${f}</li>`).join("")}
        </ul>
        <button class="btn ${plan.popular ? "btn-primary" : "btn-ghost"} btn-full" type="button" data-select-plan="${plan.title.fr}">
          ${t("pricing.cta")}
        </button>
      </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-select-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const typeSelect = document.getElementById("brief-type");
        const val = btn.dataset.selectPlan;
        if (typeSelect) {
          if (val.includes("Build + Script")) typeSelect.value = "Pack Complet (Build + Script)";
          else if (val.includes("Building")) typeSelect.value = "Building / Map Design";
          else typeSelect.value = "Scripting Luau";
          updateBriefPreview();
        }
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // ---------- Discord Brief Builder ----------
  function buildBriefText() {
    const type = document.getElementById("brief-type")?.value || "Scripting Luau";
    const budget = document.getElementById("brief-budget")?.value.trim() || (currentLang === "fr" ? "À définir" : "TBD");
    const deadline = document.getElementById("brief-deadline")?.value.trim() || (currentLang === "fr" ? "Flexible" : "Flexible");
    const user = document.getElementById("brief-user")?.value.trim() || (currentLang === "fr" ? "Non précisé" : "Not specified");
    const details =
      document.getElementById("brief-details")?.value.trim() ||
      (currentLang === "fr"
        ? "Salut Nyra ! J'aimerais discuter d'une commission Roblox avec toi."
        : "Hey Nyra! I'd love to discuss a Roblox commission with you.");

    if (currentLang === "en") {
      return `Hey Nyra (@le_r951g)! 👋
**Commission Type:** ${type}
**Estimated Budget:** ${budget}
**Deadline:** ${deadline}
**My Handle:** ${user}
**Details:** ${details}`;
    }

    return `Salut Nyra (@le_r951g) ! 👋
**Type de mission :** ${type}
**Budget estimé :** ${budget}
**Délai souhaité :** ${deadline}
**Mon pseudo :** ${user}
**Détails :** ${details}`;
  }

  function updateBriefPreview() {
    const preview = document.getElementById("brief-preview");
    if (preview) preview.textContent = buildBriefText();
  }

  // ---------- Language Switch ----------
  function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val.includes("<")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("#lang-toggle [data-lang]").forEach((span) => {
      span.classList.toggle("lang-active", span.dataset.lang === currentLang);
    });

    renderCommissionStatus();
    renderStats();
    renderProjects();
    renderLuauLab();
    renderPricing();
    updateBriefPreview();
  }

  // ---------- Neon Particle Canvas ----------
  function initCanvas() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(58, Math.floor((width * height) / 26000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.7,
        color: Math.random() > 0.45 ? "0, 240, 255" : "139, 92, 246"
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.75)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - mDist / 150) * 0.25})`;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    resize();
    draw();
  }

  // ---------- 3D Subtle Tilt on Hero Studio Card ----------
  function initHeroTilt() {
    const card = document.getElementById("hero-tilt-card");
    if (!card || window.matchMedia("(pointer: coarse)").matches) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
  }

  // ---------- Scroll Effects & Reveal ----------
  function initScroll() {
    const navbar = document.getElementById("navbar");
    const progress = document.getElementById("scroll-progress");

    const onScroll = () => {
      const y = window.scrollY;
      navbar.classList.toggle("scrolled", y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
      progress.style.width = `${pct}%`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (entry.target.id === "stats-grid") {
              animateCounters();
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  // ---------- Event Wiring ----------
  function initEvents() {
    // Copy Discord buttons
    document.querySelectorAll("[data-copy-discord]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(DATA.profile.discordUsername, "toast.discordCopied");
      });
    });

    // Language toggle
    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      currentLang = currentLang === "fr" ? "en" : "fr";
      applyLanguage();
    });

    // Mobile menu
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    menuBtn?.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });

    // Project filters
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderProjects();
      });
    });

    // Currency switch
    document.querySelectorAll(".currency-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".currency-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentCurrency = btn.dataset.currency;
        renderPricing();
      });
    });

    // Copy Luau snippet
    document.getElementById("copy-code-btn")?.addEventListener("click", () => {
      const snippet = DATA.luauSnippets[currentSnippetIndex];
      if (snippet) copyText(snippet.code, "toast.codeCopied");
    });

    // Modal close & CTA
    document.getElementById("modal-close")?.addEventListener("click", closeProjectModal);
    document.getElementById("project-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
    document.getElementById("modal-request-btn")?.addEventListener("click", () => {
      if (activeModalProject) {
        const detailsEl = document.getElementById("brief-details");
        if (detailsEl) {
          detailsEl.value =
            currentLang === "fr"
              ? `Je suis intéressé par un projet similaire à "${activeModalProject.title.fr}".`
              : `I'm interested in a project similar to "${activeModalProject.title.en}".`;
          updateBriefPreview();
        }
      }
      closeProjectModal();
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });

    // Brief form live preview & copy
    ["brief-type", "brief-budget", "brief-deadline", "brief-user", "brief-details"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", updateBriefPreview);
      document.getElementById(id)?.addEventListener("change", updateBriefPreview);
    });

    document.getElementById("brief-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      copyText(buildBriefText(), "toast.briefCopied");
    });
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage();
    initEvents();
    initCanvas();
    initHeroTilt();
    initScroll();
  });
})();
