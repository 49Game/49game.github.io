// The phone menu closes after a link is chosen, on a click anywhere else, or Escape.
(() => {
  const menu = document.querySelector("details.nav__menu");
  if (!menu) return;
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
})();

// "Get 49" in the header: an Android phone goes to Google Play, an iPhone to the App Store (as get.js decides). A
// computer, or a browser without scripts, keeps the link to the home page's "Play it now", where both stores' badges
// and the QR code are. Only the link's address changes, nothing on screen moves.
(() => {
  const ua = navigator.userAgent;
  const android = /Android/i.test(ua);
  const iphone = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const store = android ? "https://play.google.com/store/apps/details?id=com.arturperec.fortynine"
    : iphone ? "https://apps.apple.com/app/id6823997426" : "";
  if (store) document.querySelectorAll("a[data-get]").forEach((a) => a.setAttribute("href", store));
})();
