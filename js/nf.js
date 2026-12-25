// Wrong address: a demo site answers with its own 404 page, everything else with the page of mohammad.dev
(function () {
  var own = ["rozlin", "marmo", "ava-clinic", "nova-trade", "mello", "rangaviz", "lino", "toranj"], p = location.pathname.split("/"), s = p[1], h = document.documentElement, l = null;
  if (own.indexOf(s) > -1 && p[p.length - 1] !== "404.html") {
    location.replace("/" + s + (s === "toranj" && p[2] === "en" ? "/en" : "") + "/404.html");
    return;
  }
  try {
    l = localStorage.getItem("md-lang");
  } catch (e) {
    l = null;
  }
  if (l === "en") {
    h.lang = "en";
    h.dir = "ltr";
    document.title = "This page has left its orbit | mohammad.dev";
  }
  document.addEventListener("DOMContentLoaded", function () {
    var t = location.pathname;
    try {
      t = decodeURIComponent(t);
    } catch (e) {
      t = location.pathname;
    }
    document.getElementById("nf-p").textContent = t.length > 38 ? t.slice(0, 37) + "…" : t;
  });
})();
