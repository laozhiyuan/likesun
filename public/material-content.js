(function () {
  "use strict";

  function setText(root, selector, value) {
    var element = root.querySelector(selector);
    if (element && typeof value === "string") element.textContent = value;
  }

  function safeUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      var url = new URL(value, window.location.href);
      return /^(https?:|file:)$/.test(url.protocol) ? url.href : null;
    } catch (error) {
      return null;
    }
  }

  fetch("/api/content", { cache: "no-store" })
    .then(function (response) {
      if (!response.ok) throw new Error("Content unavailable");
      return response.json();
    })
    .then(function (content) {
      var material = content.material;
      var root = document.getElementById("technology");
      if (!material || !root) return;
      setText(root, "h2", material.title);
      root.querySelector("h2").style.whiteSpace = "pre-line";
      setText(root, ":scope > div > p:not(.eyebrow)", material.description);
      setText(root, "figcaption", material.caption);
      var image = root.querySelector("figure img");
      var imageUrl = safeUrl(material.image);
      if (imageUrl) image.src = imageUrl;
      if (typeof material.alt === "string") image.alt = material.alt;
      var link = root.querySelector(".text-link");
      var linkUrl = safeUrl(material.linkUrl);
      if (linkUrl) link.href = linkUrl;
      if (typeof material.linkLabel === "string") {
        link.textContent = material.linkLabel + " ";
        var arrow = document.createElement("span");
        arrow.textContent = "↗";
        link.appendChild(arrow);
      }
      if (Array.isArray(material.points)) {
        var points = root.querySelector(".material-points");
        points.replaceChildren();
        material.points.forEach(function (point) {
          var item = document.createElement("div");
          var title = document.createElement("b");
          var text = document.createElement("p");
          title.textContent = point.title || "";
          text.textContent = point.text || "";
          item.append(title, text);
          points.appendChild(item);
        });
      }
    })
    .catch(function () {
      // Keep the original homepage content if the service is unavailable.
    });
})();
