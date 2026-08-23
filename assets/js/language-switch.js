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
  item.className = "nav-item";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "nav-link";
  button.textContent = language === "zh" ? "EN" : "ZH";
  button.title = language === "zh" ? "Switch to English" : "切换到中文";
  button.setAttribute("aria-label", button.title);
  button.style.background = "none";
  button.style.border = "0";
  button.style.cursor = "pointer";
  button.style.whiteSpace = "nowrap";
  button.addEventListener("click", () => {
    const nextLanguage = language === "zh" ? "en" : "zh";
    localStorage.setItem(storageKey, nextLanguage);
    const targetPath = currentRoute ? currentRoute[nextLanguage] : nextLanguage === "zh" ? "/zh/" : "/";
    window.location.assign(`${withBaseUrl(targetPath)}${window.location.search}${window.location.hash}`);
  });
  item.append(button);

  const themeToggle = navbar.querySelector(".toggle-container");
  navbar.insertBefore(item, themeToggle || null);
})();
