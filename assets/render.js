(function () {
  var S = window.SITE, P = window.PROJECTS || [];
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { var d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; };

  $("name").textContent = S.name;
  $("tagline").textContent = S.tagline;
  $("bio").textContent = S.bio;
  $("footer-name").textContent = S.name;
  $("year").textContent = new Date().getFullYear();
  document.title = S.name + " | Projects";
  $("links").innerHTML = S.links.map(function (l) {
    return '<a href="' + esc(l.url) + '">' + esc(l.label) + "</a>";
  }).join("");

  var tags = [];
  P.forEach(function (p) { (p.tags || []).forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });

  function card(p) {
    return '<article class="card">' +
      (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' : "") +
      '<div class="body"><div class="meta">' + esc(p.year) + "</div>" +
      "<h2>" + esc(p.title) + "</h2><p>" + esc(p.summary) + "</p>" +
      '<div class="tags">' + (p.tags || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
      ((p.links || []).length ? '<div class="plinks">' + p.links.map(function (l) {
        return '<a href="' + esc(l.url) + '">' + esc(l.label) + " &rarr;</a>";
      }).join("") + "</div>" : "") +
      "</div></article>";
  }

  function show(tag) {
    $("projects").innerHTML = P.filter(function (p) { return !tag || (p.tags || []).indexOf(tag) >= 0; }).map(card).join("");
    Array.prototype.forEach.call($("filters").children, function (b) { b.classList.toggle("on", b.dataset.tag === (tag || "")); });
  }

  if (tags.length > 1) {
    $("filters").innerHTML = ['<button data-tag="">All</button>'].concat(tags.map(function (t) {
      return '<button data-tag="' + esc(t) + '">' + esc(t) + "</button>";
    })).join("");
    $("filters").addEventListener("click", function (e) { if (e.target.dataset) show(e.target.dataset.tag); });
  }
  show("");
})();
