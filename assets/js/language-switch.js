(function () {
  "use strict";

  const storageKey = "site-language";
  const scriptPath = "/assets/js/language-switch.js";
  const script = document.currentScript;
  const scriptUrl = script && script.src ? new URL(script.src) : null;
  const baseUrl = scriptUrl ? scriptUrl.pathname.slice(0, -scriptPath.length) : "";
  const routes = [
    { en: "/", zh: "/zh/", labels: { en: "about", zh: "首页" } },
    { en: "/publications/", zh: "/zh/publications/", labels: { en: "publications", zh: "论文" } },
    { en: "/projects/", zh: "/zh/projects/", labels: { en: "projects", zh: "项目" } },
    { en: "/cv/", zh: "/zh/cv/", labels: { en: "CV", zh: "简历" } },
  ];

  const stripBaseUrl = (pathname) => {
    if (baseUrl && pathname.startsWith(baseUrl)) {
      return pathname.slice(baseUrl.length) || "/";
    }
    return pathname;
  };

  const withBaseUrl = (pathname) => `${baseUrl}${pathname}`;
  const currentPath = stripBaseUrl(window.location.pathname);
  const currentRoute = routes.find((route) => route.en === currentPath || route.zh === currentPath);
  let language = currentPath.startsWith("/zh/") ? "zh" : localStorage.getItem(storageKey) === "zh" ? "zh" : "en";

  // An explicit Chinese URL wins over a previously stored preference.
  if (currentPath.startsWith("/zh/")) {
    localStorage.setItem(storageKey, "zh");
    language = "zh";
  } else if (language === "zh" && currentRoute) {
    const target = withBaseUrl(currentRoute.zh);
    window.location.replace(`${target}${window.location.search}${window.location.hash}`);
    return;
  }

  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";

  const navbar = document.querySelector("#navbar .navbar-menu-list");
  if (!navbar) return;

  const routeForHref = (href) => {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return null;
    const path = stripBaseUrl(url.pathname);
    return routes.find((route) => route.en === path || route.zh === path) || null;
  };

  navbar.querySelectorAll("a.nav-link").forEach((link) => {
    const route = routeForHref(link.href);
    if (!route) return;
    link.href = withBaseUrl(route[language]);
    link.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) node.remove();
    });
    link.prepend(document.createTextNode(route.labels[language]));
    link.closest(".nav-item")?.classList.toggle("active", currentRoute === route);
  });

  const brand = document.querySelector("#navbar .navbar-brand");
  if (brand) brand.href = withBaseUrl(language === "zh" ? "/zh/" : "/");

  const item = document.createElement("li");
  item.className = "nav-item language-toggle-item";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "nav-link language-toggle";
  const icon = document.createElement("i");
  icon.className = "fa-solid fa-language";
  icon.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.textContent = language === "zh" ? "EN" : "ZH";
  button.append(icon, label);
  button.title = language === "zh" ? "Switch to English" : "切换到中文";
  button.setAttribute("aria-label", button.title);
  button.addEventListener("click", () => {
    const nextLanguage = language === "zh" ? "en" : "zh";
    localStorage.setItem(storageKey, nextLanguage);
    const targetPath = currentRoute ? currentRoute[nextLanguage] : nextLanguage === "zh" ? "/zh/" : "/";
    window.location.assign(`${withBaseUrl(targetPath)}${window.location.search}${window.location.hash}`);
  });
  item.append(button);

  const themeToggle = navbar.querySelector(".toggle-container");
  navbar.insertBefore(item, themeToggle || null);

  const style = document.createElement("style");
  style.textContent = `
    .language-toggle-item {
      display: flex;
      align-items: center;
      margin-inline: 0.3rem;
    }

    .language-toggle {
      display: inline-flex !important;
      align-items: center;
      gap: 0.3rem;
      padding: 0.2rem 0.48rem !important;
      border: 1px solid var(--global-theme-color) !important;
      border-radius: 0.4rem;
      background: transparent;
      color: var(--global-theme-color) !important;
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1.25;
      letter-spacing: 0.04em;
      white-space: nowrap;
      cursor: pointer;
      transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease;
    }

    .language-toggle:hover,
    .language-toggle:focus-visible {
      background-color: var(--global-theme-color);
      color: var(--global-bg-color) !important;
      text-decoration: none;
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--global-theme-color) 22%, transparent);
    }

    .language-toggle:focus-visible {
      outline: none;
    }

    @media (max-width: 575.98px) {
      .language-toggle-item {
        margin: 0.35rem 0;
      }
    }
  `;
  document.head.append(style);
})();
