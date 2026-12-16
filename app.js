/* ==========================================================================
   Samudhra Tech Solutions (STS) — Billing Canvas, Modals, Forms & WhatsApp Bot
   Pure Vanilla JavaScript
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initBillingAmbientStream();
  initThemeToggle();
  initNavigationAndAnnouncement();
  initServiceExpanders();
  initModals();
  initProjectDetails();
  initCareerForm();
  initContactForm();
  initMapLoader();
  initChatbot();
  initScrollEffects();
});

/* --------------------------------------------------------------------------
   2. Billing Section Ambient Wave Stream
   -------------------------------------------------------------------------- */
function initBillingAmbientStream() {
  const canvas = document.getElementById("billing-ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let t = 0;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;
  }
  resize();
  window.addEventListener("resize", resize);

  const floatingNodes = Array.from({ length: 14 }, (_, i) => ({
    x: (i / 14) * 1.1,
    y: 0.2 + (i % 4) * 0.18,
    speed: 0.03 + (i % 3) * 0.015,
    size: 10 + (i % 3) * 5
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < 16; i++) {
      const y = (height / 16) * i;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 40) {
        const wave = Math.sin(x * 0.008 + t + i * 0.4) * 14;
        if (x === 0) ctx.moveTo(x, y + wave);
        else ctx.lineTo(x, y + wave);
      }
      ctx.strokeStyle = i % 4 === 0 ? "rgba(255, 215, 0, 0.16)" : "rgba(22, 171, 231, 0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Floating 3D isometric billing/data nodes
    floatingNodes.forEach((n, idx) => {
      n.x = (n.x + n.speed * 0.016) % 1.15;
      const px = (n.x - 0.05) * width;
      const py = n.y * height + Math.sin(t * 1.4 + idx) * 12;
      ctx.save();
      ctx.strokeStyle = idx % 2 === 0 ? "rgba(255, 215, 0, 0.35)" : "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(px - n.size / 2, py - n.size / 2, n.size, n.size);
      ctx.restore();
    });

    t += 0.018;
    requestAnimationFrame(draw);
  }
  draw();
}

/* --------------------------------------------------------------------------
   3. Theme, Navigation, Announcement & Service Expanders
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;
  if (localStorage.getItem("sts_theme") === "dark") document.body.classList.add("dark");
  toggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("sts_theme", isDark ? "dark" : "light");
  });
}

function initNavigationAndAnnouncement() {
  const announcement = document.getElementById("fixed-top-wrapper");
  document.getElementById("close-announcement")?.addEventListener("click", () => {
    if (announcement) announcement.hidden = true;
  });

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.getElementById("nav-menu");

  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll(".nav-dropdown-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        const item = trigger.closest(".nav-dropdown-item");
        if (!item) return;
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      }
    });
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (link.classList.contains("nav-dropdown-trigger") && window.innerWidth <= 1024) return;
      if (window.innerWidth <= 1024 && mobileBtn) {
        navMenu.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });
  });

  const navChatBtn = document.getElementById("nav-quick-contact");
  navChatBtn?.addEventListener("click", (e) => {
    const chatToggle = document.getElementById("chatbot-toggle-btn");
    const chatWin = document.getElementById("chatbot-window");
    if (chatToggle && chatWin) {
      e.preventDefault();
      if (chatWin.hidden) chatToggle.click();
    }
  });
}

function initServiceExpanders() {
  document.querySelectorAll(".service-card").forEach((card) => {
    const btn = card.querySelector(".btn-view-more");
    const extra = card.querySelector(".service-extra");
    if (!btn || !extra) return;

    btn.addEventListener("click", () => {
      const isHidden = extra.hidden;
      extra.hidden = !isHidden;
      btn.textContent = isHidden ? "View Less" : "View More";
      btn.setAttribute("aria-expanded", String(isHidden));
    });
  });
}

/* --------------------------------------------------------------------------
   4. Modals & Project Details
   -------------------------------------------------------------------------- */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop").forEach((m) => { m.hidden = true; });
  document.body.style.overflow = "";
}

function initModals() {
  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(trigger.dataset.openModal);
    });
  });
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });
  document.getElementById("apply-internship-direct")?.addEventListener("click", () => {
    closeAllModals();
    openCareerModal(
      "Software Development Intern",
      "Specific skills for the internship (e.g., HTML, CSS, JavaScript, specific frameworks)"
    );
  });
}

const PROJECT_DETAILS = {
  "shristi-enterprises": {
    title: "Shristi Enterprises — Website Development | Tile Visualizer | Tile Card QR Generator",
    summary: "A complete digital solution designed to showcase products, visualize tile designs, and simplify product identification through QR technology.",
    highlights: [
      "Interactive Tile Visualizer for previewing floor & wall tile layouts",
      "Automated Tile Card QR Generator for instant product lookup in showrooms",
      "Responsive product catalog website built for customer & dealer browsing"
    ],
    meta: "Website Development • Tile Visualizer • QR Technology"
  },
  "ns-asafoetida": {
    title: "NS Asafoetida — Line Sales & Billing Software",
    summary: "A streamlined billing solution designed to simplify daily sales operations, manage transactions, and improve business efficiency.",
    highlights: [
      "Fast daily line-sales entry and route-wise billing workflows",
      "Real-time transaction tracking, balance sheets & receipt generation",
      "Built for speed, accuracy, and streamlined day-to-day operations"
    ],
    meta: "Line Sales & Billing Software • Daily Transactions & Efficiency"
  },
  "magic-meat": {
    title: "Magic Meat — Multi-Branch Billing Software",
    summary: "A centralized billing solution that helps manage multiple branches, streamline sales operations, and maintain better business control.",
    highlights: [
      "Centralized multi-branch dashboard monitoring live outlet sales",
      "Fast POS billing per branch with unified pricing & inventory control",
      "Consolidated daily reporting for stronger multi-store oversight"
    ],
    meta: "Multi-Branch Billing Software • Centralized Business Control"
  },
  "kalpaka-chemicals": {
    title: "Kalpaka Chemicals — Enterprise Resource Planning (ERP)",
    summary: "A comprehensive ERP solution designed to simplify business operations, manage production activities, and improve workflow efficiency.",
    highlights: [
      "End-to-end production tracking, raw material & batch management",
      "Integrated procurement, inventory, dispatch, and finance workflows",
      "Role-based operational dashboards improving plant-wide efficiency"
    ],
    meta: "Enterprise Resource Planning (ERP) • Production & Workflow Management"
  },
  "sri-amman-stores": {
    title: "Sri Amman Stores — Grocery Delivery Application",
    summary: "A convenient digital grocery platform that makes product browsing, ordering, and delivery management easier for customers and business owners.",
    highlights: [
      "Easy category-based grocery browsing & fast mobile cart checkout",
      "Order management, dispatch tracking & customer delivery updates",
      "Store-owner panel for pricing, stock availability & fulfillment control"
    ],
    meta: "Grocery Delivery Application • Customer & Store Management"
  },
  ecommerce: {
    title: "E-Commerce Store",
    summary: "Custom e-commerce store with secure checkout and easy product management.",
    highlights: [
      "Custom storefront with responsive design & fast checkout",
      "Integrated Billing Software, CRM & Digital Marketing readiness",
      "Order tracking, catalog management & mobile app compatibility"
    ],
    meta: "Thoothukudi, Tamil Nadu • Call +91 73394 70191"
  },
  "billing-software": {
    title: "Smart Billing Software",
    summary: "Smart GST billing software with inventory management, invoice automation, and real-time business reports.",
    highlights: [
      "GST Invoicing — Create professional GST-compliant invoices in seconds",
      "Inventory Management — Track stock levels, purchases & sales in real time",
      "Business Reports — Instant profit, loss & sales reports at your fingertips",
      "Cloud & Secure — Access your data anywhere, anytime — fully secured",
      "Plans: Basic (₹9,999 / Year), Standard (₹19,999 / Year), Premium (₹49,999 / Year)"
    ],
    meta: "Serving Thoothukudi, Tirunelveli, Tenkasi, Virudhunagar, Madurai & Tamil Nadu"
  },
  "static-websites": {
    title: "Web Development & Static Websites",
    summary: "Fast, secure, and mobile-responsive static websites for businesses, portfolios, and personal branding.",
    highlights: [
      "Services: Custom Web Development, Web Application Development, Responsive Web Design, E-Commerce Solutions, CMS Development, API Development, Website Maintenance, SEO Optimization",
      "Client Showcases: Boutique Website, Restaurant Website, Construction Web App, Hospital Web App, Organic Makeup Products E-commerce",
      "50+ Web Projects Completed • 98% Client Satisfaction Rate • 5+ Years Experience • 24/7 Support"
    ],
    meta: "Business Hours: Monday - Saturday: 9:00 AM - 6:00 PM"
  },
  "mobile-apps": {
    title: "Mobile Applications",
    summary: "Custom Android apps with smooth performance and modern UI/UX, including full E-commerce app solutions.",
    highlights: [
      "Modern UI/UX crafted for smooth Android performance",
      "Full E-commerce mobile app solutions & real-time order updates",
      "Seamless integration with Web Development, Billing Software & CRM"
    ],
    meta: "4/133X, Muthammal Colony, 3rd Street, Tuticorin-628002, Tamilnadu"
  },
  "digital-marketing": {
    title: "Digital Marketing",
    summary: "Data-driven digital marketing with SEO, social media growth, and targeted ad campaigns.",
    highlights: [
      "Search Engine Optimization (SEO) to increase online visibility",
      "Social media growth & brand engagement across platforms",
      "Targeted Google & paid advertising campaigns to boost conversion rates"
    ],
    meta: "samudhratechsolutions@gmail.com • +91 73394 70191"
  },
  crm: {
    title: "CRM (Customer Relationship Management)",
    summary: "CRM(Customer Relationship Management) software for businesses to manage customers,sales, leads, support, and customer relationships from one powerful platform.",
    highlights: [
      "Centralized customer database & lead pipeline tracking",
      "Sales follow-ups, support tickets & relationship history",
      "Built for business efficiency across Tamil Nadu"
    ],
    meta: "Schedule a Free Consultation Call: +91 73394 70191"
  }
};

function initProjectDetails() {
  const modalTitle = document.getElementById("projectModalTitle");
  const modalBody = document.getElementById("projectModalBody");

  function showProject(key) {
    const data = PROJECT_DETAILS[key];
    if (!data || !modalTitle || !modalBody) return;

    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <p>${data.summary}</p>
      <h3>Key Capabilities &amp; Highlights</h3>
      <ul style="padding-left:1.2rem; color: var(--text-muted); line-height:1.7;">
        ${data.highlights.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <p style="margin-top:1rem; font-size:0.86rem;"><strong>${data.meta}</strong></p>
      <div class="modal-cta-row">
        <a href="tel:+917339470191" class="btn-pill btn-primary">📞 Call +91 73394 70191</a>
        <a href="#contact" class="btn-pill btn-outline" id="project-contact-jump">Get started</a>
      </div>
    `;
    document.getElementById("project-contact-jump")?.addEventListener("click", closeAllModals);
    openModal("projectModal");
  }

  document.querySelectorAll("[data-project-detail]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showProject(el.dataset.projectDetail);
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showProject(el.dataset.projectDetail);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Careers Form, Contact Form & Map Loader
   -------------------------------------------------------------------------- */
function openCareerModal(role, skillsLabel) {
  const titleEl = document.getElementById("careerModalTitle");
  const roleInput = document.getElementById("career-role-input");
  const skillsEl = document.getElementById("career-skills-label");
  const feedback = document.getElementById("career-feedback");

  if (titleEl) titleEl.textContent = `Apply for ${role}`;
  if (roleInput) roleInput.value = role;
  if (skillsEl) skillsEl.textContent = skillsLabel;
  if (feedback) {
    feedback.textContent = "";
    feedback.className = "form-feedback";
  }
  openModal("careerModal");
}

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
}

function isValidPhone(val) {
  const digits = val.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function initCareerForm() {
  document.querySelectorAll(".career-apply-btn").forEach((btn) => {
    btn.addEventListener("click", () => openCareerModal(btn.dataset.role, btn.dataset.skillsLabel));
  });

  const coverInput = document.getElementById("career-cover");
  const countEl = document.getElementById("cover-word-count");
  if (coverInput && countEl) {
    coverInput.addEventListener("input", () => {
      const words = coverInput.value.trim().split(/\s+/).filter(Boolean);
      if (words.length > 120) coverInput.value = words.slice(0, 120).join(" ");
      const finalCount = coverInput.value.trim() ? coverInput.value.trim().split(/\s+/).length : 0;
      countEl.textContent = `Word count: ${finalCount}/120`;
    });
  }

  const form = document.getElementById("career-apply-form");
  const feedback = document.getElementById("career-feedback");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("career-name")?.value.trim();
    const email = document.getElementById("career-email")?.value.trim();
    const phone = document.getElementById("career-phone")?.value.trim();
    const role = document.getElementById("career-role-input")?.value;

    if (!name || !email || !phone) {
      feedback.textContent = "Please fill in your name, email, and phone number.";
      feedback.className = "form-feedback error";
      return;
    }
    if (!isValidEmail(email)) {
      feedback.textContent = "Please enter a valid email address (e.g., name@example.com).";
      feedback.className = "form-feedback error";
      return;
    }
    if (!isValidPhone(phone)) {
      feedback.textContent = "Please enter a valid phone number (at least 10 digits).";
      feedback.className = "form-feedback error";
      return;
    }
    feedback.textContent = `Thank you, ${name}! Your application for ${role} has been recorded. Our team will contact you at ${phone} or via samudhratechsolutions@gmail.com.`;
    feedback.className = "form-feedback success";
    form.reset();
    if (countEl) countEl.textContent = "Word count: 0/120";
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name")?.value.trim();
    const email = document.getElementById("contact-email")?.value.trim();
    const phone = document.getElementById("contact-phone")?.value.trim();
    const message = document.getElementById("contact-message")?.value.trim();

    if (!name || !email || !phone || !message) {
      feedback.textContent = "Please complete all fields before sending your message.";
      feedback.className = "form-feedback error";
      return;
    }
    if (!isValidEmail(email)) {
      feedback.textContent = "Please enter a valid email address (e.g., name@example.com).";
      feedback.className = "form-feedback error";
      return;
    }
    if (!isValidPhone(phone)) {
      feedback.textContent = "Please enter a valid phone number (at least 10 digits).";
      feedback.className = "form-feedback error";
      return;
    }
    feedback.textContent = `Thank you, ${name}! Your inquiry has been received. Call +91 73394 70191 for immediate assistance.`;
    feedback.className = "form-feedback success";
    form.reset();
  });
}

function initMapLoader() {
  const wrap = document.getElementById("map-frame-wrap");
  if (!wrap || wrap.querySelector("iframe")) return;
  wrap.innerHTML = `<iframe title="Samudhra Tech Solutions Location Map" src="https://maps.google.com/maps?q=8.817513,78.128830&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
}

/* --------------------------------------------------------------------------
   6. STS AI Assistant — Exact 7-Step Appointment & WhatsApp Booking Flow
      1. Mobile Number -> 2. Email Address -> 3. Business / Project ->
      4. Service -> 5. Budget -> 6. Preferred Timing -> 7. Book + WhatsApp
   -------------------------------------------------------------------------- */
function initChatbot() {
  const bubble = document.getElementById("chatbot-welcome-bubble");
  const closeBubble = document.getElementById("close-chat-bubble");
  const openFromBubble = document.getElementById("open-chat-from-bubble");
  const toggleBtn = document.getElementById("chatbot-toggle-btn");
  const chatWindow = document.getElementById("chatbot-window");
  const closeWindow = document.getElementById("close-chat-window");
  const form = document.getElementById("chatbot-form");
  const input = document.getElementById("chatbot-input");
  const messages = document.getElementById("chatbot-messages");
  const suggestionsBox = document.getElementById("chatbot-suggestions");

  const STEPS = {
    MOBILE: "mobile",
    EMAIL: "email",
    TYPE: "type",
    SERVICE: "service",
    BUDGET: "budget",
    TIMING: "timing",
    BOOKED: "booked"
  };

  let step = STEPS.MOBILE;
  let startedPrompt = false;
  const lead = { mobile: "", email: "", name: "", type: "", service: "", budget: "", timing: "" };

  function nowTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function appendMessage(text, sender, extraHtml = "") {
    if (!messages) return;
    const div = document.createElement("div");
    div.className = `chat-msg ${sender}`;
    const p = document.createElement("span");
    p.textContent = text;
    div.appendChild(p);
    if (extraHtml) {
      const wrap = document.createElement("div");
      wrap.innerHTML = extraHtml;
      div.appendChild(wrap);
    }
    const timeEl = document.createElement("span");
    timeEl.className = "chat-msg-time";
    timeEl.textContent = nowTime();
    div.appendChild(timeEl);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function renderChips(options) {
    if (!suggestionsBox) return;
    suggestionsBox.innerHTML = "";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chat-chip";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleUserInput(opt, true));
      suggestionsBox.appendChild(btn);
    });
  }

  function startGuidedFlow() {
    if (!startedPrompt) {
      startedPrompt = true;
      appendMessage("To provide you with the best assistance, could you please share your valid Mobile Number?", "bot");
      renderChips([]);
      if (input) input.placeholder = "Enter your 10-digit Mobile Number...";
    }
  }

  function openChat(autoPrompt = false) {
    if (bubble) bubble.hidden = true;
    if (chatWindow) chatWindow.hidden = false;
    if (autoPrompt) startGuidedFlow();
    input?.focus();
  }

  closeBubble?.addEventListener("click", () => { if (bubble) bubble.hidden = true; });
  openFromBubble?.addEventListener("click", () => openChat(true));
  toggleBtn?.addEventListener("click", () => {
    if (!chatWindow) return;
    if (chatWindow.hidden) openChat(true);
    else chatWindow.hidden = true;
  });
  closeWindow?.addEventListener("click", () => { if (chatWindow) chatWindow.hidden = true; });

  function extractValidMobile(val) {
    const digits = val.replace(/\D/g, "");
    if (digits.length === 10 && /^[6-9]/.test(digits)) return digits;
    if (digits.length === 12 && digits.startsWith("91") && /^[6-9]/.test(digits.slice(2))) return digits.slice(2);
    if (digits.length >= 10 && digits.length <= 13) return digits;
    return null;
  }

  function extractValidEmail(val) {
    const match = val.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/);
    return match ? match[0] : null;
  }

  function handleUserInput(val, fromChip = false) {
    if (!val) return;
    appendMessage(val, "user");

    setTimeout(() => {
      if (step === STEPS.BOOKED && val === "Book Another Call") {
        step = STEPS.MOBILE;
        startedPrompt = true;
        appendMessage("To provide you with the best assistance, could you please share your valid Mobile Number?", "bot");
        renderChips([]);
        if (input) input.placeholder = "Enter your 10-digit Mobile Number...";
        return;
      }

      if (step === STEPS.MOBILE) {
        const mobile = extractValidMobile(val);
        if (!mobile) {
          appendMessage(startedPrompt
            ? "Please enter a valid 10-digit Mobile Number (e.g., 9876543210)."
            : "To provide you with the best assistance, could you please share your valid Mobile Number?", "bot");
          startedPrompt = true;
          return;
        }
        lead.mobile = mobile;
        step = STEPS.EMAIL;
        appendMessage("May I know your valid Email Address, so that I can send you detailed information?", "bot");
        if (input) input.placeholder = "Enter your valid Email Address...";
        return;
      }

      if (step === STEPS.EMAIL) {
        const email = extractValidEmail(val);
        if (!email) {
          appendMessage("Please enter a valid Email Address (e.g., name@example.com).", "bot");
          return;
        }
        lead.email = email;
        lead.name = email.split("@")[0].replace(/[^a-zA-Z0-9 ]/g, " ").trim() || "there";
        step = STEPS.TYPE;
        appendMessage(`Great to meet you, ${lead.name}! 🚀 What's your Business or Project about?`, "bot");
        renderChips(["Business", "Project"]);
        if (input) input.placeholder = "Choose Business or Project...";
        return;
      }

      if (step === STEPS.TYPE) {
        lead.type = val;
        step = STEPS.SERVICE;
        appendMessage("Awesome! Which service are you most interested in?", "bot");
        renderChips([
          "Website Development",
          "Custom Application",
          "Mobile App",
          "Desktop Applications",
          "Billing Software"
        ]);
        if (input) input.placeholder = "Select a service...";
        return;
      }

      if (step === STEPS.SERVICE) {
        lead.service = val;
        step = STEPS.BUDGET;
        appendMessage("What's your approximate budget for this project?", "bot");
        renderChips(["₹5-25k", "₹25-50k", "₹50-75k", "₹75-1L"]);
        if (input) input.placeholder = "Select approximate budget...";
        return;
      }

      if (step === STEPS.BUDGET) {
        lead.budget = val;
        step = STEPS.TIMING;
        appendMessage("Perfect! When would you prefer your free strategy call?", "bot");
        renderChips(["Morning (9–12)", "Afternoon (12–4)", "Evening (4–7)"]);
        if (input) input.placeholder = "Select preferred timing...";
        return;
      }

      if (step === STEPS.TIMING) {
        lead.timing = val;
        step = STEPS.BOOKED;

        const waMessage =
          `Hello Samudhra Tech Solutions! New Free Strategy Call Booking:%0A` +
          `Name: ${encodeURIComponent(lead.name)}%0A` +
          `Mobile: ${encodeURIComponent(lead.mobile)}%0A` +
          `Email: ${encodeURIComponent(lead.email)}%0A` +
          `Type: ${encodeURIComponent(lead.type)}%0A` +
          `Service: ${encodeURIComponent(lead.service)}%0A` +
          `Budget: ${encodeURIComponent(lead.budget)}%0A` +
          `Preferred Call Time: ${encodeURIComponent(lead.timing)}`;

        const waUrl = `https://wa.me/917339470191?text=${waMessage}`;

        appendMessage(
          `🎉 Appointment Booked, ${lead.name}! Summary: ${lead.type} • ${lead.service} • Budget ${lead.budget} • Preferred Call: ${lead.timing}. Click below to send this directly to our owner on WhatsApp (+91 73394 70191):`,
          "bot",
          `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="chat-wa-link">📲 Send Message on WhatsApp</a>`
        );

        if (fromChip) {
          window.open(waUrl, "_blank", "noopener,noreferrer");
        }

        renderChips(["Book Another Call"]);
        if (input) input.placeholder = "Ask anything else about STS...";
        return;
      }

      appendMessage("Your strategy call is booked! Click 'Send Message on WhatsApp' above or call +91 73394 70191 anytime.", "bot");
    }, 240);
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input?.value.trim();
    if (!val) return;
    input.value = "";
    handleUserInput(val, false);
  });
}

/* --------------------------------------------------------------------------
   7. Scroll Reveal & Back-to-Top Visibility
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  function revealInViewport() {
    const triggerY = window.innerHeight + 120;
    reveals.forEach((el) => {
      if (!el.classList.contains("in-view") && el.getBoundingClientRect().top <= triggerY) {
        el.classList.add("in-view");
      }
    });
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }
  revealInViewport();
  window.addEventListener("scroll", revealInViewport, { passive: true });
  window.addEventListener("hashchange", () => setTimeout(revealInViewport, 50));

  const scrollTopBtn = document.getElementById("scroll-top-btn");
  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      scrollTopBtn.classList.toggle("visible", window.scrollY > 320);
    }, { passive: true });
  }
}
