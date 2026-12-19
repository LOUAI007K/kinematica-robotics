/**
 * KINEMATICA — Main UI & Rendering Controller
 */
(() => {
  "use strict";

  const data = window.KINEMATICA_DATA;
  if (!data) return;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  /* ------------------------------------------------------------------------
     Populate About Institution
     ------------------------------------------------------------------------ */
  const aboutInstitution = document.getElementById("about-institution");
  if (aboutInstitution && data.teamMeta?.institution) {
    aboutInstitution.textContent = data.teamMeta.institution;
  }

  /* ------------------------------------------------------------------------
     Render Team Members
     ------------------------------------------------------------------------ */
  const teamGrid = document.getElementById("team-grid");
  if (teamGrid && Array.isArray(data.teamMembers)) {
    data.teamMembers.forEach((member) => {
      const card = el("article", "team-card reveal");

      const photoWrap = el("div", "team-photo-wrap");
      const img = document.createElement("img");
      img.src = member.photo || "assets/images/team/member-placeholder.svg";
      img.alt = `${member.name} — ${member.role}`;
      img.loading = "lazy";
      photoWrap.appendChild(img);

      const body = el("div", "team-body");
      body.appendChild(el("span", "team-role", member.role));
      body.appendChild(el("h3", "team-name", member.name));
      body.appendChild(el("p", "team-academic", member.academicBackground));
      body.appendChild(el("p", "team-bio", member.bio));

      if (Array.isArray(member.specialties) && member.specialties.length) {
        const tags = el("ul", "tag-list");
        member.specialties.forEach((spec) => {
          tags.appendChild(el("li", "tag", spec));
        });
        body.appendChild(tags);
      }

      const links = el("div", "team-links");
      if (member.github) {
        const gh = el("a", "", "GitHub");
        gh.href = member.github;
        gh.target = "_blank";
        gh.rel = "noopener noreferrer";
        links.appendChild(gh);
      }
      if (member.linkedin) {
        const li = el("a", "", "LinkedIn");
        li.href = member.linkedin;
        li.target = "_blank";
        li.rel = "noopener noreferrer";
        links.appendChild(li);
      }
      if (!member.github && !member.linkedin) {
        links.appendChild(el("span", "placeholder-note", "Profile links: [Optional / Pending]"));
      }
      body.appendChild(links);

      card.append(photoWrap, body);
      teamGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Render Engineering Expertise
     ------------------------------------------------------------------------ */
  const expertiseGrid = document.getElementById("expertise-grid");
  if (expertiseGrid && Array.isArray(data.expertiseDomains)) {
    data.expertiseDomains.forEach((domain) => {
      const card = el("article", "expertise-card reveal");

      const top = el("div", "expertise-top");
      top.appendChild(el("span", "expertise-id", domain.id));
      top.appendChild(el("span", "mono-tag", "DOMAIN"));

      card.appendChild(top);
      card.appendChild(el("h3", "", domain.title));
      card.appendChild(el("p", "", domain.summary));

      const list = el("ul", "capability-list");
      (domain.capabilities || []).forEach((cap) => {
        list.appendChild(el("li", "", cap));
      });
      card.appendChild(list);

      expertiseGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Render Projects
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid && Array.isArray(data.projects)) {
    data.projects.forEach((project) => {
      const card = el(
        "article",
        `project-card reveal${project.featured ? " project-card--featured" : ""}`
      );

      const media = el("div", "project-media");
      const img = document.createElement("img");
      img.src = project.image || "assets/images/projects/robot-placeholder.svg";
      img.alt = project.imageAlt || `${project.name} visual`;
      img.loading = "lazy";
      media.appendChild(img);

      const body = el("div", "project-body");
      const meta = el("div", "project-meta");
      meta.appendChild(el("span", "mono-label", project.category));
      meta.appendChild(el("span", "project-status", project.status));

      body.appendChild(meta);
      body.appendChild(el("h3", "", project.name));
      body.appendChild(el("p", "", project.description));

      if (Array.isArray(project.technologies) && project.technologies.length) {
        const techList = el("ul", "tag-list");
        project.technologies.forEach((tech) => {
          techList.appendChild(el("li", "tag", tech));
        });
        body.appendChild(techList);
      }

      const links = el("div", "team-links");
      if (project.github) {
        const repo = el("a", "", "View GitHub Repository");
        repo.href = project.github;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        links.appendChild(repo);
      } else {
        links.appendChild(el("span", "placeholder-note", "GitHub repository: [To be linked]"));
      }
      body.appendChild(links);

      card.append(media, body);
      projectsGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Render 3D Robot Subsystems
     ------------------------------------------------------------------------ */
  const robotSubsystems = document.getElementById("robot-subsystems");
  if (robotSubsystems && Array.isArray(data.robotSpecs?.subsystems)) {
    data.robotSpecs.subsystems.forEach((sys) => {
      const card = el("article", "info-block");
      card.appendChild(el("span", "mono-label", sys.code));
      card.appendChild(el("h3", "", sys.title));
      card.appendChild(el("p", "", sys.detail));
      robotSubsystems.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Render Gallery & Lightbox
     ------------------------------------------------------------------------ */
  const galleryGrid = document.getElementById("gallery-grid");
  const galleryFilters = document.getElementById("gallery-filters");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");

  let lastFocusedTrigger = null;

  const openLightbox = (item, triggerEl) => {
    if (!lightbox) return;
    lastFocusedTrigger = triggerEl;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCategory.textContent = item.category;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.caption;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  };

  if (lightbox) {
    lightbox.querySelectorAll("[data-lightbox-close]").forEach((node) => {
      node.addEventListener("click", closeLightbox);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLightbox();
    });
  }

  const renderGalleryItems = (filterCategory) => {
    if (!galleryGrid || !Array.isArray(data.gallery)) return;
    galleryGrid.innerHTML = "";

    const items =
      filterCategory === "All"
        ? data.gallery
        : data.gallery.filter((item) => item.category === filterCategory);

    items.forEach((item) => {
      const figure = el("figure", "gallery-item");
      figure.tabIndex = 0;
      figure.setAttribute("role", "button");
      figure.setAttribute("aria-label", `Inspect ${item.title}`);

      const thumb = el("div", "gallery-thumb");
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title;
      img.loading = "lazy";
      thumb.appendChild(img);

      const caption = el("figcaption", "gallery-caption");
      caption.appendChild(el("span", "mono-label", item.category));
      caption.appendChild(el("h3", "", item.title));
      caption.appendChild(el("p", "", item.caption));

      figure.append(thumb, caption);

      figure.addEventListener("click", () => openLightbox(item, figure));
      figure.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(item, figure);
        }
      });

      galleryGrid.appendChild(figure);
    });
  };

  if (galleryFilters && Array.isArray(data.gallery)) {
    const categories = ["All", ...new Set(data.gallery.map((g) => g.category))];
    categories.forEach((cat, index) => {
      const btn = el("button", `filter-btn${index === 0 ? " active" : ""}`, cat);
      btn.type = "button";
      btn.addEventListener("click", () => {
        galleryFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderGalleryItems(cat);
      });
      galleryFilters.appendChild(btn);
    });
    renderGalleryItems("All");
  }

  /* ------------------------------------------------------------------------
     Render Contact Cards
     ------------------------------------------------------------------------ */
  const contactGrid = document.getElementById("contact-grid");

  if (contactGrid && data.contact) {
    const emailCard = el("article", "contact-card reveal");
    emailCard.appendChild(el("span", "mono-label", "EMAIL"));
    emailCard.appendChild(el("h3", "", "Direct Inquiries"));
    if (data.contact.email) {
      const mailLink = el("a", "", data.contact.email);
      mailLink.href = `mailto:${data.contact.email}`;
      emailCard.appendChild(mailLink);
    } else {
      emailCard.appendChild(el("p", "placeholder-note", "Team email: To be announced"));
    }
    contactGrid.appendChild(emailCard);

    const instCard = el("article", "contact-card reveal");
    instCard.appendChild(el("span", "mono-label", "INSTITUTION & LOCATION"));
    instCard.appendChild(el("h3", "", "Academic Base"));
    instCard.appendChild(el("p", "", data.contact.institution));
    instCard.appendChild(el("p", "placeholder-note", data.contact.location));
    contactGrid.appendChild(instCard);
  }

  /* ------------------------------------------------------------------------
     Footer Current Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  const setNavOpen = (open) => {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    primaryNav.classList.toggle("is-open", open);
  };

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setNavOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setNavOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     Active Section Highlighting & Scroll Reveal
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll("main section[id]");
  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  const revealTargets = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((node) => node.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((node) => revealObserver.observe(node));
  }
})();
