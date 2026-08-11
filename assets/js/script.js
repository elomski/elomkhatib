'use strict';

/**
 * element toggle function
 */

const elemToggleFunc = function (elem) { elem.classList.toggle("active"); }



/**
 * header sticky & go to top
 */

const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {

  if (window.scrollY >= 10) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }

});



/**
 * navbar toggle
 */

const navToggleBtn = document.querySelector("[data-nav-toggle-btn]");
const navbar = document.querySelector("[data-navbar]");

navToggleBtn.addEventListener("click", function () {

  elemToggleFunc(navToggleBtn);
  elemToggleFunc(navbar);
  elemToggleFunc(document.body);

});



/**
 * skills toggle
 */

const toggleBtnBox = document.querySelector("[data-toggle-box]");
const toggleBtns = document.querySelectorAll("[data-toggle-btn]");
const skillsBox = document.querySelector("[data-skills-box]");

for (let i = 0; i < toggleBtns.length; i++) {
  toggleBtns[i].addEventListener("click", function () {

    elemToggleFunc(toggleBtnBox);
    for (let i = 0; i < toggleBtns.length; i++) { elemToggleFunc(toggleBtns[i]); }
    elemToggleFunc(skillsBox);

  });
}



/**
 * dark & light theme toggle
 */

const themeToggleBtn = document.querySelector("[data-theme-btn]");

themeToggleBtn.addEventListener("click", function () {

  elemToggleFunc(themeToggleBtn);

  if (themeToggleBtn.classList.contains("active")) {
    document.body.classList.remove("dark_theme");
    document.body.classList.add("light_theme");

    localStorage.setItem("theme", "light_theme");
  } else {
    document.body.classList.add("dark_theme");
    document.body.classList.remove("light_theme");

    localStorage.setItem("theme", "dark_theme");
  }

});

/**
 * check & apply last time selected theme from localStorage
 */

if (localStorage.getItem("theme") === "light_theme") {
  themeToggleBtn.classList.add("active");
  document.body.classList.remove("dark_theme");
  document.body.classList.add("light_theme");
} else {
  themeToggleBtn.classList.remove("active");
  document.body.classList.remove("light_theme");
  document.body.classList.add("dark_theme");
}


/**
 * i18n - FR / EN language switch
 */

const translations = {
  fr: {
    site_title: "GLE Komlan Elom — Développeur Web & Mobile",
    theme_btn: "Changer de thème",
    nav_toggle: "Afficher le menu",
    nav_home: "Accueil.",
    nav_about: "À propos.",
    nav_skills: "Compétences.",
    nav_projects: "Projets.",
    nav_contact: "Contact.",
    hero_title: "Je Conçois & Développe des Produits Web & Mobile",
    cta_contact: "Me contacter",
    tooltip_phone: "Téléphone",
    scroll_down: "Défiler",
    stat1_label: "Années d'expérience",
    stat2_label: "Projets réalisés",
    stat3_label: "Entreprises collaborées",
    about_subtitle: "À propos de moi",
    about_title: "Développeur Web & Mobile basé à Lomé, Togo",
    about_text: "Salut ! Je suis Elom, développeur web et mobile dynamique et passionné par la création de produits numériques soignés, du design à la mise en production. Je développe des applications mobiles natives en Kotlin ainsi que des sites et applications web avec React, Next.js, Vue.js et Laravel. J'aime intégrer des API, connecter des services cloud (AWS, Firebase) et optimiser les performances pour offrir la meilleure expérience possible aux utilisateurs. Curieux et rigoureux, je travaille aussi bien en autonomie qu'en équipe, avec les méthodes agiles (Scrum).",
    cta_cv: "Télécharger mon CV",
    skills_subtitle: "Mes compétences",
    skills_title: "Les technologies que je maîtrise",
    skills_text: "Je développe des interfaces web et mobiles simples, intuitives et réactives, en m'appuyant sur ces technologies pour livrer des produits performants et bien pensés.",
    toggle_skills: "Compétences",
    toggle_tools: "Outils",
    tool_cli: "Ligne de commande",
    projects_subtitle: "Mes projets",
    projects_title: "Quelques projets sur lesquels j'ai travaillé",
    projects_text: "Une sélection de sites et d'applications web développés en solo ou en équipe, du front-end à l'intégration des API.",
    proj_asef_title: "Église El Dorado & ONG ASEF",
    proj_asef_tag: "Site vitrine ONG",
    proj_bsb_tag: "Menu digital",
    proj_app_tag: "Application web",
    proj_smartland_tag: "Gestion foncière",
    proj_invoice_tag: "Facturation",
    see_more_github: "Voir plus sur GitHub",
    contact_title: "Un projet en tête ? Discutons-en",
    contact_text: "N'hésitez pas à me contacter pour toute opportunité ou collaboration. Remplissez le formulaire et je reviendrai vers vous rapidement.",
    label_address: "Adresse :",
    label_phone: "Téléphone :",
    label_email: "Email :",
    form_name: "Nom",
    ph_name: "ex. Jean Dupont",
    form_email: "Email",
    ph_email: "ex. jean@mail.com",
    form_phone: "Téléphone",
    ph_phone: "Numéro de téléphone",
    form_message: "Message",
    ph_message: "Écrivez votre message...",
    form_submit: "Envoyer",
    form_sending: "Envoi en cours...",
    form_success: "Merci ! Votre message a bien été envoyé.",
    form_error: "Oups, une erreur est survenue. Réessayez ou écrivez-moi directement par email.",
    footer_copyright: "© 2026 GLE Komlan Elom. Tous droits réservés",
    go_top: "Aller en haut",
  },
  en: {
    site_title: "GLE Komlan Elom — Web & Mobile Developer",
    theme_btn: "Change Theme",
    nav_toggle: "Toggle Menu",
    nav_home: "Home.",
    nav_about: "About.",
    nav_skills: "Skills.",
    nav_projects: "Projects.",
    nav_contact: "Contact.",
    hero_title: "I Design & Build Web & Mobile Products",
    cta_contact: "Get in touch",
    tooltip_phone: "Phone",
    scroll_down: "Scroll",
    stat1_label: "Years of Experience",
    stat2_label: "Completed Projects",
    stat3_label: "Companies Worked With",
    about_subtitle: "About me",
    about_title: "Web & Mobile Developer based in Lomé, Togo",
    about_text: "Hi! I'm Elom, a dynamic web and mobile developer passionate about building polished digital products, from design to production. I build native mobile apps with Kotlin as well as websites and web apps with React, Next.js, Vue.js and Laravel. I enjoy integrating APIs, connecting cloud services (AWS, Firebase) and optimizing performance to deliver the best possible experience to users. Curious and thorough, I work well both independently and in a team, using agile methods (Scrum).",
    cta_cv: "Download my CV",
    skills_subtitle: "My skills",
    skills_title: "The technologies I work with",
    skills_text: "I build simple, intuitive and responsive web and mobile interfaces, relying on these technologies to deliver well-thought-out, high-performing products.",
    toggle_skills: "Skills",
    toggle_tools: "Tools",
    tool_cli: "Command Line",
    projects_subtitle: "My work",
    projects_title: "A few projects I've worked on",
    projects_text: "A selection of websites and web apps built solo or as part of a team, from front-end to API integration.",
    proj_asef_title: "El Dorado Church & ASEF NGO",
    proj_asef_tag: "NGO showcase site",
    proj_bsb_tag: "Digital menu",
    proj_app_tag: "Web application",
    proj_smartland_tag: "Land management",
    proj_invoice_tag: "Invoicing",
    see_more_github: "See more on GitHub",
    contact_title: "Have a Project in Mind? Let's Talk",
    contact_text: "Feel free to reach out for any opportunity or collaboration. Fill out the form and I'll get back to you shortly.",
    label_address: "Address:",
    label_phone: "Phone:",
    label_email: "Email:",
    form_name: "Name",
    ph_name: "e.g. John Doe",
    form_email: "Email",
    ph_email: "e.g. john@mail.com",
    form_phone: "Phone",
    ph_phone: "Phone number",
    form_message: "Message",
    ph_message: "Write your message...",
    form_submit: "Send",
    form_sending: "Sending...",
    form_success: "Thanks! Your message has been sent.",
    form_error: "Oops, something went wrong. Please try again or email me directly.",
    footer_copyright: "© 2026 GLE Komlan Elom. All rights reserved",
    go_top: "Go to Top",
  },
};

let currentLang = "fr";

function setLanguage(lang) {

  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang][key] !== undefined) {
      el.setAttribute("placeholder", translations[lang][key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-aria");
    if (translations[lang][key] !== undefined) {
      el.setAttribute("aria-label", translations[lang][key]);
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-title");
    if (translations[lang][key] !== undefined) {
      el.setAttribute("title", translations[lang][key]);
    }
  });

  document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === lang);
  });

}

document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    setLanguage(btn.getAttribute("data-lang-btn"));
  });
});

setLanguage("fr");



/**
 * contact form - AJAX submission via Formspree
 */

const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-form-status");
const contactSubmitBtn = document.getElementById("contact-submit-btn");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (contactForm.action.includes("YOUR_FORM_ID")) {
      contactStatus.textContent = "Formulaire non configuré : remplace YOUR_FORM_ID par ton identifiant Formspree.";
      contactStatus.className = "form-status error";
      return;
    }

    contactSubmitBtn.disabled = true;
    contactStatus.className = "form-status";
    contactStatus.textContent = translations[currentLang].form_sending;

    const data = new FormData(contactForm);

    fetch(contactForm.action, {
      method: "POST",
      body: data,
      headers: { "Accept": "application/json" },
    })
      .then(function (response) {
        if (response.ok) {
          contactStatus.textContent = translations[currentLang].form_success;
          contactStatus.className = "form-status success";
          contactForm.reset();
        } else {
          contactStatus.textContent = translations[currentLang].form_error;
          contactStatus.className = "form-status error";
        }
      })
      .catch(function () {
        contactStatus.textContent = translations[currentLang].form_error;
        contactStatus.className = "form-status error";
      })
      .finally(function () {
        contactSubmitBtn.disabled = false;
      });

  });
}
