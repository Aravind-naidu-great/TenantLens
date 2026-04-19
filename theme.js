(function () {
  var key = "tenantlens-theme";
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function apply(saved) {
    var dark = saved !== "light";
    document.body.classList.toggle("light", !dark);
    btn.classList.toggle("on", dark);
  }

  apply(localStorage.getItem(key) || "dark");

  btn.addEventListener("click", function () {
    var next = document.body.classList.contains("light") ? "dark" : "light";
    localStorage.setItem(key, next);
    apply(next);
  });
})();
