/*
 * Set productionOrigin to the exact HTTPS origin after the domain is registered.
 * Example: "https://portfolio.example.com"
 *
 * Leave it empty until the final domain is known. The script will then use the
 * current public origin and mark Vercel preview hosts as noindex.
 */
window.SITE_CONFIG = Object.freeze({
  productionOrigin: "",
});

(function configureSeo() {
  const configOrigin = String(
    window.SITE_CONFIG.productionOrigin || "",
  ).replace(/\/$/, "");
  const currentOrigin = window.location.origin;
  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const isVercelPreview = /\.vercel\.app$/.test(window.location.hostname);
  const previewHost =
    isVercelPreview && (!configOrigin || currentOrigin !== configOrigin);

  if (previewHost) {
    document
      .querySelectorAll(
        'meta[name="robots"], meta[name="googlebot"], meta[name="bingbot"]',
      )
      .forEach((meta) => meta.setAttribute("content", "noindex, nofollow"));
  }

  const origin = previewHost
    ? ""
    : configOrigin || (!isLocal ? currentOrigin : "");
  if (!origin) return;

  const pageUrl = `${origin}/`;
  const imageUrl = `${origin}/assets/social-preview.png`;

  const canonical = document.querySelector("#canonical-link");
  const alternate = document.querySelector("#alternate-link");
  canonical?.setAttribute("href", pageUrl);
  alternate?.setAttribute("href", pageUrl);

  document
    .querySelectorAll(
      'meta[property="og:url"], meta[property="og:image"], meta[name="twitter:image"]',
    )
    .forEach((meta) => {
      if (meta.getAttribute("property") === "og:url")
        meta.setAttribute("content", pageUrl);
    });

  const ogUrl =
    document.querySelector('meta[property="og:url"]') ||
    document.createElement("meta");
  if (!ogUrl.parentNode) {
    ogUrl.setAttribute("property", "og:url");
    document.head.appendChild(ogUrl);
  }
  ogUrl.setAttribute("content", pageUrl);

  document
    .querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]')
    .forEach((meta) => meta.setAttribute("content", imageUrl));

  document
    .querySelectorAll("#person-jsonld, #projects-jsonld")
    .forEach((script) => {
      const data = JSON.parse(script.textContent);
      const rewrite = (value) => {
        if (Array.isArray(value)) value.forEach(rewrite);
        else if (value && typeof value === "object") {
          Object.keys(value).forEach((key) => {
            if (
              key === "url" &&
              typeof value[key] === "string" &&
              !/^https?:\/\//.test(value[key]) &&
              value[key].startsWith("/")
            ) {
              value[key] = `${origin}${value[key]}`;
            }
            rewrite(value[key]);
          });
        }
      };
      rewrite(data);
      script.textContent = JSON.stringify(data);
    });
})();
