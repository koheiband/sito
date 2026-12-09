/* =====================================================================
   KŌHEI — logica del sito (vanilla JS, nessuna dipendenza)
   Non serve modificare questo file per aggiornare i contenuti:
   usa js/content.js e js/live.js.
   ===================================================================== */
(function () {
  "use strict";

  var I18N = window.KOHEI_I18N;
  var C = window.KOHEI_CONTENT;
  var LIVE = window.KOHEI_LIVE || [];
  var LANGS = ["it", "en"];
  var lang = pickLang();

  /* ---------- Icone social (SVG disegnate a mano, colore = currentColor) ---------- */
  var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">';
  var ICONS = {
    instagram: ICO + '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>',
    bandcamp: ICO + '<path d="M0 18.75l7.44-13.5H24l-7.44 13.5z" fill="currentColor"/></svg>',
    spotify: ICO + '<circle cx="12" cy="12" r="11" fill="currentColor"/><path class="ico-cut" d="M6 9.3c4-1.2 8.5-.9 12 1.1M6.7 12.7c3.3-.9 7-.6 9.9 1M7.4 15.9c2.6-.7 5.4-.5 7.6.8" fill="none" stroke-width="1.8" stroke-linecap="round"/></svg>',
    youtube: ICO + '<rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="currentColor"/><path class="ico-cut-fill" d="M9.8 8.6v6.8l5.9-3.4z"/></svg>',
    facebook: ICO + '<circle cx="12" cy="12" r="11" fill="currentColor"/><path class="ico-cut-fill" d="M13.3 20.9v-6.6h2.2l.35-2.6H13.3v-1.6c0-.75.2-1.25 1.3-1.25h1.35V6.55c-.23-.03-1.05-.1-2-.1-1.97 0-3.32 1.2-3.32 3.4v1.87H8.4v2.6h2.23v6.6z"/></svg>',
    soundcloud: ICO + '<path d="M10 17V8.6a5.5 5.5 0 0 1 10.3 2.5A3 3 0 1 1 21 17z" fill="currentColor"/><rect x="1" y="13" width="1.3" height="4" rx=".65" fill="currentColor"/><rect x="3.3" y="11.4" width="1.3" height="5.6" rx=".65" fill="currentColor"/><rect x="5.6" y="10" width="1.3" height="7" rx=".65" fill="currentColor"/><rect x="7.9" y="9.2" width="1.3" height="7.8" rx=".65" fill="currentColor"/></svg>'
  };

  /* ---------- Utility ---------- */
  function isPlaceholder(v) { return typeof v === "string" && /\[[^\]]+\]/.test(v); }
  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.it[key] || ""; }
  function loc(v) { return v && typeof v === "object" ? (v[lang] || v.it || "") : (v || ""); }
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  // Data di oggi in formato AAAA-MM-GG, fuso orario del visitatore
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function isISODate(s) { return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s); }
  function parseISO(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtDate(s, opts) {
    return new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", opts).format(parseISO(s));
  }

  // Link esterno; se l'URL è un segnaposto il link resta visibile ma marcato e inattivo
  function extLink(url, label, cls) {
    var a = el("a", { class: cls || "", href: isPlaceholder(url) ? "#" : url });
    a.appendChild(document.createTextNode(label));
    if (isPlaceholder(url)) {
      a.classList.add("is-placeholder");
      a.setAttribute("aria-disabled", "true");
      a.title = t("placeholder") + ": " + url;
      a.addEventListener("click", function (e) { e.preventDefault(); });
    } else if (/^https?:/.test(url)) {
      a.target = "_blank";
      a.rel = "noopener";
      a.appendChild(el("span", { class: "visually-hidden", text: " " + t("newTab") }));
    }
    return a;
  }

  function img(src, alt, w, h) {
    var i = el("img", { alt: loc(alt), width: w, height: h, loading: "lazy", decoding: "async" });
    if (isPlaceholder(src)) {
      i.classList.add("is-placeholder");
      i.alt = t("placeholder");
      i.title = src;
    } else {
      i.src = src;
      if (/-1280\.webp$/.test(src)) {
        i.srcset = src.replace(/-1280\.webp$/, "-640.webp") + " 640w, " + src + " 1280w";
        i.sizes = "100vw";
      } else if (/-1200\.webp$/.test(src)) {
        i.srcset = src.replace(/-1200\.webp$/, "-600.webp") + " 600w, " + src + " 1200w";
        i.sizes = "(min-width: 700px) 45vw, 100vw";
      }
    }
    return i;
  }

  /* ---------- Lingua ---------- */
  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem("kohei-lang"); if (LANGS.indexOf(s) > -1) return s; } catch (e) {}
    // Default sempre italiano: l'inglese solo se scelto con la bandiera o con ?lang=en
    return "it";
  }
  function applyStaticTexts() {
    document.documentElement.lang = lang;
    var page = document.documentElement.getAttribute("data-page") || "meta";
    document.title = t(page + ".title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t(page + ".description"));
    var canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.href = canon.href.split("?")[0] + (lang === "en" ? "?lang=en" : "");

    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = t(n.getAttribute("data-i18n"));
      if (v) n.textContent = v;
    });
    // testi con corsivi (<em>) scritti in i18n.js: mai contenuti esterni
    document.querySelectorAll("[data-i18n-html]").forEach(function (n) {
      var v = t(n.getAttribute("data-i18n-html"));
      if (v) n.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (n) {
      n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        n.setAttribute(p[0], t(p[1]));
      });
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      var on = b.getAttribute("data-set-lang") === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    // blocchi di testo lunghi (pagina privacy)
    document.querySelectorAll("[data-lang-block]").forEach(function (n) {
      n.hidden = n.getAttribute("data-lang-block") !== lang;
    });
    var loc_ = document.querySelector('input[name="locale"]');
    if (loc_) loc_.value = lang;
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("kohei-lang", l); } catch (e) {} // preferenza tecnica, non è un cookie
    var u = new URL(location.href);
    if (l === "it") u.searchParams.delete("lang"); else u.searchParams.set("lang", l);
    history.replaceState(null, "", u);
    renderAll();
  }

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    var header = document.querySelector(".site-header");
    var btn = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    function setOpen(open) {
      header.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
      document.body.style.overflow = open ? "hidden" : "";
      if (open) setTimeout(function () { var first = nav.querySelector("a"); if (first) first.focus(); }, 60);
    }
    btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) { setOpen(false); btn.focus(); }
    });
    window.matchMedia("(min-width: 900px)").addEventListener("change", function () { setOpen(false); });
  }

  /* ---------- Crediti ---------- */
  // "Artwork: @nome" con link al profilo dell'artista
  function creditLine(key, cls) {
    var c = C.credits && C.credits[key];
    if (!c) return null;
    return el("p", { class: "credit " + (cls || "") }, [loc(c.label) + ": ", extLink(c.url, c.name, "credit__link")]);
  }
  function renderCredits() {
    var photo = document.getElementById("photo-credit");
    if (photo) photo.replaceChildren.apply(photo, [creditLine("photo")].filter(Boolean));
    var ul = document.getElementById("footer-credits");
    if (!ul || !C.credits) return;
    ul.textContent = "";
    Object.keys(C.credits).forEach(function (k) {
      var c = C.credits[k];
      var label = loc(c.label) + (c.works ? " " + loc(c.works) : "") + ": ";
      ul.appendChild(el("li", null, [label, extLink(c.url, c.name, "credit__link")]));
    });
  }

  function slug(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  /* ---------- News ---------- */
  function renderNews() {
    var root = document.getElementById("news-list");
    if (!root) return;
    root.textContent = "";
    // più recenti in cima; a parità di data resta l'ordine scritto in content.js
    var list = (C.news || []).slice().sort(function (a, b) { var x = a.date || "", y = b.date || ""; return x < y ? 1 : x > y ? -1 : 0; });
    document.getElementById("news").hidden = !list.length;
    list.forEach(function (n) {
      var link = null;
      if (n.link && n.link.href) {
        link = /^https?:/.test(n.link.href) ? extLink(n.link.href, loc(n.link.label), "news-item__link")
                                           : el("a", { class: "news-item__link", href: n.link.href, text: loc(n.link.label) + " ↓" });
      }
      root.appendChild(el("p", { class: "news-item" }, [
        isISODate(n.date) ? el("time", { class: "news-item__date", datetime: n.date, text: fmtDate(n.date, { day: "2-digit", month: "2-digit", year: "numeric" }) }) : null,
        el("span", { class: "news-item__text", text: loc(n.text) }),
        link
      ]));
    });
  }

  /* ---------- Musica ---------- */
  function releaseStatus(r) {
    var today = todayISO();
    if (isISODate(r.date)) {
      // released: true → già uscita anche se la data ufficiale non è ancora arrivata
      if (r.date > today && !r.released) return { text: t("music.outOn") + " " + fmtDate(r.date, { day: "numeric", month: "long", year: "numeric" }), upcoming: true };
      return { text: r.date.slice(0, 4), upcoming: false };
    }
    if (r.upcoming) return { text: t("music.soon"), upcoming: true };
    return { text: isPlaceholder(r.date) ? r.date : "", upcoming: false };
  }
  // badgeFrom / badgeUntil ("AAAA-MM-GG", facoltativi): finestra in cui il bollino è visibile
  function showBadge(r) {
    if (!r.badge) return false;
    var today = todayISO();
    if (isISODate(r.badgeFrom) && today < r.badgeFrom) return false;
    if (isISODate(r.badgeUntil) && today >= r.badgeUntil) return false;
    return true;
  }
  function renderReleases() {
    var root = document.getElementById("releases");
    if (!root) return;
    root.textContent = "";
    // prima le uscite future, poi le altre in ordine di data decrescente
    // ordine cronologico inverso: la più lontana nel futuro in cima.
    // "Prossimamente" senza data conta come la più futura; uscita passata senza data va in fondo.
    function when(r) { return isISODate(r.date) ? r.date : (r.upcoming ? "9999-12-31" : "0000-00-00"); }
    var list = C.releases.slice().sort(function (a, b) { return when(a) < when(b) ? 1 : -1; });
    list.forEach(function (r) {
      var st = releaseStatus(r);
      var meta = el("p", { class: "release__meta" }, [
        loc(r.type), st.text ? " · " : "",
        st.text ? el("span", { class: st.upcoming ? "release__status" : "", text: st.text }) : null
      ]);
      var body = el("div", { class: "release__body" }, [meta, el("h3", { class: "release__title", text: r.title })]);
      var lab = r.label && C.labels && C.labels[r.label];
      if (lab) {
        var logo = lab.logo ? el("img", { class: "release__label-logo", src: lab.logo, alt: "", width: "189", height: "240", loading: "lazy", decoding: "async" }) : null;
        var labEl = lab.url ? extLink(lab.url, lab.name, "release__label-link") : el("span", { text: lab.name });
        if (lab.url && logo) labEl.insertBefore(logo, labEl.firstChild);
        body.appendChild(el("p", { class: "release__label" }, lab.url ? [labEl] : [logo, labEl]));
      }

      if (r.tracks && r.tracks.length) {
        body.appendChild(el("p", { class: "release__tracks-label", text: t("music.tracklist") }));
        body.appendChild(el("ol", { class: "release__tracks" }, r.tracks.map(function (tr) { return el("li", { text: tr }); })));
      }
      // presave solo prima dell'uscita; url null = bottone non cliccabile
      var links = (r.links || []).filter(function (l) { return !(l.presave && !st.upcoming); });
      if (links.length) {
        var box = el("div", { class: "release__links", role: "group", "aria-label": t("music.listen") + " — " + r.title });
        links.forEach(function (l) {
          if (l.url) {
            box.appendChild(extLink(l.url, l.name, "btn btn--small" + (l.presave ? " btn--presave" : "")));
          } else {
            var when = isISODate(r.date) ? t("music.availableFrom") + " " + fmtDate(r.date, { day: "numeric", month: "long" }) : t("music.soon");
            box.appendChild(el("span", { class: "btn btn--small is-disabled", "aria-disabled": "true", title: when }, [
              l.name, el("span", { class: "visually-hidden", text: " — " + when })
            ]));
          }
        });
        body.appendChild(box);
      }
      var cover = img(r.cover, r.coverAlt, 1200, 1200);
      cover.classList.add("release__cover");
      var soon = r.upcoming && st.upcoming;   // semitrasparente finché non esce
      root.appendChild(el("article", { class: "release" + (soon ? " release--soon" : ""), id: slug(r.title) }, [
        el("figure", { class: "release__figure" }, [
          cover,
          showBadge(r) ? el("span", { class: "release__badge" }, [el("span", { text: loc(r.badge) })]) : null,
          r.credit ? el("figcaption", null, [creditLine(r.credit)]) : null
        ]),
        body
      ]));
    });
  }

  /* ---------- Live ---------- */
  function showItem(s, past) {
    var dateText = s.placeholder ? "[DATA]" :
      fmtDate(s.date, past ? { day: "2-digit", month: "2-digit", year: "numeric" } : { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    var place = el("p", { class: "show__place" }, [
      el("span", { class: "show__city", text: s.city + (s.country ? " (" + s.country + ")" : "") }),
      el("br"), el("span", { class: "show__venue", text: s.venue }),
      s.note ? el("br") : null, s.note ? el("span", { class: "show__note", text: loc(s.note) }) : null
    ]);
    place.style.margin = "0";
    var cta = null;
    if (!past) {
      if (s.soldOut) cta = el("span", { class: "show__soldout", text: t("live.soldout") });
      else if (s.tickets) cta = extLink(s.tickets, t("live.tickets"), "btn btn--invert btn--small");
      else if (s.info) cta = extLink(s.info, t("live.free"), "btn btn--invert btn--small");
      if (cta) cta.classList.add("show__cta");
    }
    var li = el("li", { class: "show" + (s.placeholder ? " is-placeholder" : "") }, [
      el("time", { class: "show__date", datetime: s.placeholder ? null : s.date, text: dateText }), place, cta
    ]);
    return li;
  }
  function renderLive() {
    var up = document.getElementById("shows-upcoming");
    var pastList = document.getElementById("shows-past");
    var archive = document.getElementById("shows-archive");
    var empty = document.getElementById("shows-empty");
    if (!up) return;
    var today = todayISO();
    var valid = LIVE.filter(function (s) { return isISODate(s.date); });
    var upcoming = valid.filter(function (s) { return s.date >= today; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var past = valid.filter(function (s) { return s.date < today; }).sort(function (a, b) { return a.date > b.date ? -1 : 1; });

    up.textContent = ""; pastList.textContent = "";
    upcoming.forEach(function (s) { up.appendChild(showItem(s, false)); });
    past.forEach(function (s) { pastList.appendChild(showItem(s, true)); });
    up.hidden = !upcoming.length;
    empty.hidden = !!upcoming.length;
    archive.hidden = !past.length;
    injectEventsLD(upcoming.filter(function (s) { return !s.placeholder; }));
  }
  // Dati strutturati per Google (solo date reali future)
  function injectEventsLD(shows) {
    var old = document.getElementById("ld-events");
    if (old) old.remove();
    if (!shows.length) return;
    var data = shows.map(function (s) {
      var ev = {
        "@context": "https://schema.org", "@type": "MusicEvent",
        name: "KŌHEI — " + s.city, startDate: s.date,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: { "@type": "Place", name: s.venue, address: { "@type": "PostalAddress", addressLocality: s.city, addressCountry: s.country || "IT" } },
        performer: { "@type": "MusicGroup", name: "KŌHEI" }
      };
      if (s.tickets && !isPlaceholder(s.tickets)) ev.offers = { "@type": "Offer", url: s.tickets, availability: s.soldOut ? "https://schema.org/SoldOut" : "https://schema.org/InStock" };
      return ev;
    });
    var sc = el("script", { type: "application/ld+json", id: "ld-events" });
    sc.textContent = JSON.stringify(data);
    document.head.appendChild(sc);
  }

  /* ---------- Video: click-to-load su youtube-nocookie ---------- */
  function renderVideos() {
    var root = document.getElementById("videos");
    if (!root) return;
    root.textContent = "";
    C.videos.slice(0, 1).forEach(function (v) {
      var frame = el("div", { class: "video__frame" });
      if (!v.id) {
        // video non ancora pubblico: solo anteprima, niente player né link a YouTube
        var still = img(v.thumb, { it: "Anteprima del video " + v.title, en: v.title + " video preview" }, 1280, 720);
        still.classList.add("video__still");
        frame.appendChild(still);
        if (v.premieres && v.premieres.length) {
          // bottoni sovrapposti all'anteprima, uno per premiere
          var over = el("div", { class: "video__overlay" });
          v.premieres.forEach(function (p) {
            var inner = [el("span", { class: "video__btn-label", text: loc(p.label) }), el("span", { class: "video__btn-name", text: p.name })];
            if (p.url) {
              var a = extLink(p.url, "", "video__btn");
              inner.forEach(function (n) { a.insertBefore(n, a.lastChild && a.lastChild.classList && a.lastChild.classList.contains("visually-hidden") ? a.lastChild : null); });
              over.appendChild(a);
            } else {
              over.appendChild(el("span", { class: "video__btn is-disabled", "aria-disabled": "true" },
                inner.concat([el("span", { class: "video__btn-soon", text: t("video.soonShort") })])));
            }
          });
          frame.appendChild(over);
          root.appendChild(el("figure", { class: "video", style: "margin:0" }, [frame, el("figcaption", { class: "video__title", text: v.title })]));
          return;
        }
        var soon = el("div", { class: "video__soon" }, [
          el("p", { class: "video__soon-label", text: t("video.soon") }),
          v.presave ? extLink(v.presave, t("music.presave"), "btn btn--small btn--invert") : null
        ]);
        root.appendChild(el("figure", { class: "video", style: "margin:0" }, [frame, el("figcaption", null, [soon])]));
        return;
      }
      if (isPlaceholder(v.id)) {
        frame.classList.add("is-placeholder");
        frame.appendChild(el("p", { class: "video__missing", text: t("video.missing") + " " + v.id }));
      } else {
        var btn = el("button", { class: "video__play", type: "button", "aria-label": t("video.play") + ": " + v.title });
        var th = img(v.thumb, "", 1280, 720);
        th.alt = "";
        btn.appendChild(th);
        btn.appendChild(el("span", { class: "video__icon", "aria-hidden": "true" }));
        btn.addEventListener("click", function () {
          var f = el("iframe", {
            src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.id) + "?autoplay=1&rel=0",
            title: v.title,
            allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
            allowfullscreen: "",
            referrerpolicy: "strict-origin-when-cross-origin"
          });
          frame.replaceChildren(f);
          f.focus();
        });
        frame.appendChild(btn);
      }
      root.appendChild(el("figure", { class: "video", style: "margin:0" }, [
        frame, el("figcaption", { class: "video__title", text: v.title })
      ]));
    });
  }

  /* ---------- Press ---------- */
  // bandiere disegnate in SVG (le emoji non si vedono su Windows)
  var flagN = 0;
  function flagSVG(code) {
    var v = '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">';
    switch (code) {
      case "IT": return v + '<rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ce2b37"/></svg>';
      case "FR": return v + '<rect width="10" height="20" fill="#0055A4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#EF4135"/></svg>';
      case "ES": return v + '<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>';
      case "AR": return v + '<rect width="30" height="20" fill="#74ACDF"/><rect y="6.67" width="30" height="6.67" fill="#fff"/><circle cx="15" cy="10" r="2" fill="#F6B40E"/></svg>';
      case "DE": return v + '<rect width="30" height="7" fill="#000"/><rect y="6.6" width="30" height="7" fill="#DD0000"/><rect y="13.3" width="30" height="6.7" fill="#FFCE00"/></svg>';
      case "US":
        var s = "";
        for (var i = 0; i < 13; i++) s += '<rect y="' + (i * 20 / 13).toFixed(2) + '" width="30" height="' + (20 / 13).toFixed(2) + '" fill="' + (i % 2 ? "#fff" : "#B22234") + '"/>';
        return v + s + '<rect width="13" height="' + (20 * 7 / 13).toFixed(2) + '" fill="#3C3B6E"/></svg>';
      case "GB":
        var id = "gbclip" + (++flagN);
        return '<svg class="flag" viewBox="0 0 60 30" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice"><clipPath id="' + id + '"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><path d="M0,0v30h60v-30z" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#' + id + ')" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>';
      default: return v + '<rect width="30" height="20" fill="#D4D4D4"/></svg>';
    }
  }
  function countryName(code) {
    if (isPlaceholder(code)) return code;
    try { return new Intl.DisplayNames([lang === "it" ? "it" : "en"], { type: "region" }).of(code); }
    catch (e) { return code; }
  }
  function pressFlag(code) {
    var name = countryName(code);
    var f = el("span", { class: "press-item__flag" + (isPlaceholder(code) ? " is-placeholder" : ""), role: "img", "aria-label": name, title: name });
    f.innerHTML = flagSVG(code);
    return f;
  }
  function renderPress() {
    var root = document.getElementById("press-groups");
    if (!root || !C.press) return;
    root.textContent = "";
    // tutto in fila, separato da "·": bandierina + testata (link) + eventuale citazione
    C.press.forEach(function (p) {
      root.appendChild(el("li", { class: "press-item" }, [
        pressFlag(p.country),
        extLink(p.url, p.outlet, "press-item__link"),
        p.quote ? el("q", { class: "press-item__quote", cite: p.url, text: p.quote }) : null
      ]));
    });
  }

  /* ---------- Merch ---------- */
  function renderMerch() {
    var ul = document.getElementById("merch-gallery");
    if (!ul || !C.merch) return;
    ul.textContent = "";
    (C.merch.photos || []).forEach(function (ph) {
      var i = el("img", { alt: loc(ph.alt), width: 1080, height: 1440, loading: "lazy", decoding: "async" });
      if (isPlaceholder(ph.src)) { i.classList.add("is-placeholder"); i.title = ph.src; }
      else {
        i.src = ph.src;
        if (/-1080\.webp$/.test(ph.src)) {
          i.srcset = ph.src.replace(/-1080\.webp$/, "-540.webp") + " 540w, " + ph.src + " 1080w";
          i.sizes = "(min-width: 800px) 30vw, 85vw";
        }
      }
      ul.appendChild(el("li", null, [i]));
    });
    var mc = document.getElementById("merch-credit");
    if (mc) mc.replaceChildren.apply(mc, [C.merch.credit ? creditLine(C.merch.credit) : null].filter(Boolean));
    var store = document.getElementById("merch-store");
    var a = document.getElementById("merch-link");
    store.hidden = !C.merch.url;
    if (C.merch.url) {
      var fresh = extLink(C.merch.url, t("merch.cta"), a.className);
      fresh.id = "merch-link";
      a.replaceWith(fresh);
    }
  }

  /* ---------- Newsletter ---------- */
  function initNewsletter() {
    var f = document.getElementById("news-form");
    if (!f) return;
    var msg = document.getElementById("news-msg");
    var action = C.newsletter && C.newsletter.action;
    if (action && !isPlaceholder(action)) f.action = action;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "";
      if (!f.checkValidity()) { f.reportValidity(); return; }
      if (!action || isPlaceholder(action)) { msg.textContent = t("news.notReady"); return; }
      // Invio diretto a Brevo. La risposta non è leggibile (no-cors):
      // Brevo invia poi l'email di conferma (double opt-in) all'iscritto.
      var btn = f.querySelector('button[type="submit"]');
      btn.disabled = true;
      fetch(action, { method: "POST", mode: "no-cors", body: new FormData(f) })
        .then(function () { f.reset(); msg.textContent = t("news.ok"); })
        .catch(function () { msg.textContent = t("news.error"); })
        .then(function () { btn.disabled = false; var l = f.querySelector('input[name="locale"]'); if (l) l.value = lang; });
    });
  }

  /* ---------- Contatti ---------- */
  function renderContacts() {
    var follow = document.getElementById("contact-follow");
    if (follow) {
      var dl = follow.parentNode;
      dl.querySelectorAll("[data-contact]").forEach(function (n) { n.remove(); });
      C.contacts.filter(function (c) { return c.email; }).forEach(function (c) {
        var dt = el("dt", { "data-contact": "", text: loc(c.label) });
        var dd = el("dd", { "data-contact": "" }, [el("a", { class: "big-link", href: "mailto:" + c.email, text: c.email })]);
        dl.insertBefore(dt, follow);
        dl.insertBefore(dd, follow);
      });
    }
    var ul = document.getElementById("contact-socials");
    if (ul) {
      ul.textContent = "";
      C.socials.filter(function (s) { return s.url; }).forEach(function (s) {
        var a = extLink(s.url, "", "social-link");
        var svg = ICONS[s.name.toLowerCase()];
        if (svg) {
          // icona visibile; il nome resta per lettori di schermo e come tooltip
          a.insertAdjacentHTML("afterbegin", svg + '<span class="visually-hidden">' + s.name + "</span>");
          a.title = s.name;
        } else {
          a.insertBefore(document.createTextNode(s.name), a.firstChild);
        }
        ul.appendChild(el("li", null, [a]));
      });
    }
  }

  /* ---------- Link che portano la lingua (es. privacy) ---------- */
  function updateLangLinks() {
    document.querySelectorAll("[data-privacy-link]").forEach(function (a) {
      var base = a.getAttribute("href").replace(/\?lang=en/, "");
      var hash = "";
      var i = base.indexOf("#");
      if (i > -1) { hash = base.slice(i).replace(/-en$/, ""); base = base.slice(0, i); }
      if (hash && lang === "en") hash += "-en";
      a.setAttribute("href", base + (lang === "en" ? "?lang=en" : "") + hash);
    });
  }

  function renderAll() {
    applyStaticTexts();
    if (C) {
      renderNews(); renderReleases(); renderLive(); renderVideos(); renderMerch(); renderPress(); renderContacts(); renderCredits();
    }
    updateLangLinks();
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderAll();
    initMenu();
    initNewsletter();
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
    });
  });
})();
