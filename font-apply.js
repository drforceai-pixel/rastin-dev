(() => {
  let fb = window.__FZB || "";
  if (fb.length === 28499) fb = fb.slice(0, 12599) + "Y" + fb.slice(12599);
  const b64 = (window.__FZA || "") + fb + (window.__FZC || "");
  const s = document.createElement("style");
  s.textContent = '@font-face{font-family:Vazirmatn;src:url("data:font/woff2;base64,' + b64 + '") format("woff2");font-weight:100 900;font-style:normal;font-display:swap}';
  document.head.appendChild(s);
  window.__FZA = window.__FZB = window.__FZC = null;
})();
