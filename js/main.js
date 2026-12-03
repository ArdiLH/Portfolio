
/* =====================================================
   MAIN.JS — Optimized Image Rendering
   Lazy Loading, Async Decoding, Progressive Loading
   Routing, Filter, Hover Preview & Lightbox
   ===================================================== */

const ratio = (p, i) => {
  const r = p.ratios || ["1/1"];
  return r[i % r.length];
};

const $ = s => document.querySelector(s);
const app = $("#app");

// Escape HTML
const esc = s => String(s).replace(/[&<>"]/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;"
}[c]));

// Image generator
// Lazy loading digunakan untuk galeri biasa.
// Lightbox bisa menggunakan eager loading.
const art = (p, i, extra = "", loading = "lazy") => {
  const src = p.imgs[i];

  return `
    <figure
      class="art ${extra}"
      style="--h:${(p.hue + i * 23) % 360};aspect-ratio:${ratio(p, i)}"
      data-i="${i}"
      tabindex="0"
    >
      ${src ? `
        <img
          class="progressive-img"
          src="${esc(src)}"
          alt="${esc(p.title)} ${i + 1}"
          loading="${loading}"
          decoding="async"
          onerror="this.remove()"
        >
      ` : ""}
    </figure>
  `;
};

// Cover generator
const cover = p => `
  <div class="art cover" style="--h:${p.hue}">
    ${p.cover ? `
      <img
        class="progressive-img"
        src="${esc(p.cover)}"
        alt="${esc(p.title)}"
        loading="lazy"
        decoding="async"
        onerror="this.remove()"
      >
    ` : ""}
  </div>
`;

// Progressive image loader
function wireImages(root = app) {
  root.querySelectorAll("img.progressive-img").forEach(img => {
    const loaded = () => img.classList.add("is-loaded");

    if (img.complete) {
      if (img.naturalWidth > 0) {
        loaded();
      } else {
        img.remove();
      }
      return;
    }

    img.addEventListener("load", loaded, { once: true });
  });
}

// Initial setup
$("#logo").textContent = ME.name + " ®";
document.title = ME.name + " — " + ME.role;


// =====================================================
// HOME
// =====================================================

function home() {
  const cats = [...new Set(P.flatMap(p => p.cat))];

  const mq = [...ME.skills, ...ME.skills]
    .map(s => `<span>${esc(s)}</span>`)
    .join("");

  app.innerHTML = `
    <section class="hero">
      <h1>
        ${ME.headline.map(l => `
          <span><i>${esc(l)}</i></span>
        `).join("")}
      </h1>
      <p>${esc(ME.intro)}</p>
    </section>

    <div class="marquee" aria-hidden="true">
      <div>${mq}</div>
    </div>

    <div class="sec-h" id="works">
      <h2>Karya pilihan</h2>

      <div class="chips" role="group" aria-label="Filter kategori">
        <button class="chip" aria-pressed="true" data-c="">
          Semua
        </button>

        ${cats.map(c => `
          <button
            class="chip"
            aria-pressed="false"
            data-c="${esc(c)}"
          >${esc(c)}</button>
        `).join("")}
      </div>
    </div>

    <div class="list">
      ${P.map((p, i) => `
        <a
          class="row"
          href="#/work/${p.slug}"
          data-i="${i}"
          data-cat="${esc(p.cat.join("|"))}"
        >
          <b>${esc(p.title)}</b>
          <em>${p.year}</em>
          <small>${esc(p.cat.join(", "))}</small>
          <div class="thumbs">${cover(p)}</div>
        </a>
      `).join("")}
    </div>

    <div class="sec-h" id="about">
      <h2>Tentang</h2>
    </div>

    <section class="about">
      <div class="card">
        <div class="ph">
          ${ME.photo ? `
            <img
              class="progressive-img"
              src="${esc(ME.photo)}"
              alt="Foto ${esc(ME.name)}"
              loading="lazy"
              decoding="async"
              onerror="this.replaceWith('${esc(ME.name[0])}')"
            >
          ` : esc(ME.name[0])}
        </div>

        <h3>${esc(ME.name)}</h3>
        <p>${esc(ME.role)}</p>
      </div>

      <div>
        <h2>${esc(ME.aboutTitle)}</h2>
        <p class="bio">${esc(ME.bio)}</p>

        <div class="tools">
          ${ME.tools.map(t => `<span>${esc(t)}</span>`).join("")}
        </div>

        ${cv()}
      </div>
    </section>

    ${contact()}
  `;

  // Load images after rendering
  wireImages();

  // Category filters
  const chips = app.querySelectorAll(".chip");

  chips.forEach(b => {
    b.onclick = () => {
      chips.forEach(x =>
        x.setAttribute("aria-pressed", x === b)
      );

      app.querySelectorAll(".row").forEach(r => {
        r.classList.toggle(
          "hide",
          !!b.dataset.c &&
          !r.dataset.cat.split("|").includes(b.dataset.c)
        );
      });
    };
  });

  bindPeek();
}


// =====================================================
// CV
// =====================================================

function cv() {
  const li = a => a.map(x => `
    <li>
      <div>
        <b>${esc(x.title)}</b>
        ${x.sub ? `<span>${esc(x.sub)}</span>` : ""}
      </div>
      <em>${esc(x.time)}</em>
    </li>
  `).join("");

  return `
    <div class="cv">
      <div>
        <h3>Pengalaman</h3>
        <ul>${li(ME.experience)}</ul>
      </div>

      <div>
        <h3>Pendidikan</h3>
        <ul>${li(ME.education)}</ul>
      </div>
    </div>
  `;
}


// =====================================================
// CONTACT
// =====================================================

function contact() {
  return `
    <section class="contact" id="contact">
      <p style="color:#8d90a3;margin-bottom:12px">
        ${esc(ME.contactLead)}
      </p>

      <a class="big" href="mailto:${esc(ME.email)}">
        ${esc(ME.contactTitle)}
      </a>

      <div class="socials">
        ${ME.socials.map(([n, u]) => `
          <a href="${esc(u)}" target="_blank" rel="noopener">
            ${esc(n)}
          </a>
        `).join("")}
      </div>

      <div class="foot">
        <span>© ${new Date().getFullYear()} ${esc(ME.name)}</span>
        <a href="#/" onclick="scrollTo({top:0})">Ke atas ↑</a>
      </div>
    </section>
  `;
}


// =====================================================
// PROJECT DETAIL
// =====================================================

function project(slug) {
  const k = P.findIndex(p => p.slug === slug);

  if (k < 0) return home();

  const p = P[k];
  const n = p.n || p.imgs.length;
  const others = P.filter((_, i) => i !== k);

  app.innerHTML = `
    <section class="proj">
      <aside class="side">
        <a class="back" href="#/works">← Semua karya</a>

        <div class="card">
          <h1>${esc(p.title)}</h1>

          <h4>Info</h4>
          <p>${esc(p.desc)}</p>

          <h4>Software</h4>
          <p>${esc(p.software)}</p>

          <h4>Tahun</h4>
          <p>${p.year}</p>

          <h4>Kategori</h4>
          <p>${esc(p.cat.join(", "))}</p>
        </div>
      </aside>

      <div class="gal">
        ${Array.from({ length: n }, (_, i) => art(p, i)).join("")}
      </div>
    </section>

    <div class="sec-h">
      <h2>Proyek lainnya</h2>
    </div>

    <div class="more">
      ${others.map(o => `
        <a href="#/work/${o.slug}">
          ${cover(o)}
          <b>${esc(o.title)}</b>
        </a>
      `).join("")}
    </div>

    ${contact()}
  `;

  // Progressive loading for gallery
  wireImages();

  // Lightbox click events
  const figs = [...app.querySelectorAll(".gal .art")];

  figs.forEach((f, i) => {
    f.onclick = () => lb(p, i, n);

    f.onkeydown = e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        lb(p, i, n);
      }
    };
  });
}


// =====================================================
// HOVER PREVIEW
// =====================================================

let peekRaf;
let tx = 0, ty = 0;
let cx = 0, cy = 0;

const peek = $("#peek");

function bindPeek() {
  app.querySelectorAll(".row").forEach(r => {

    r.addEventListener("mouseenter", () => {
      peek.innerHTML = cover(P[r.dataset.i]);
      peek.classList.add("on");

      wireImages(peek);
    });

    r.addEventListener("mouseleave", () => {
      peek.classList.remove("on");
    });

  });
}

// Cache peek and update only on animation frames
addEventListener("mousemove", e => {
  tx = e.clientX + 24;
  ty = e.clientY - 100;
});

function movePeek() {
  cx += (tx - cx) * 0.14;
  cy += (ty - cy) * 0.14;

  if (peek) {
    peek.style.transform =
      `translate3d(${cx}px,${cy}px,0)`;
  }

  requestAnimationFrame(movePeek);
}

requestAnimationFrame(movePeek);


// =====================================================
// LIGHTBOX
// =====================================================

let cur, idx, tot;

function lb(p, i, n) {
  cur = p;
  idx = i;
  tot = n;

  const el = $("#lb");
  el.classList.add("on");

  show();
}

function show() {
  const [a, b] = ratio(cur, idx).split("/");
  const k = a / b;

  const w = Math.min(
    innerWidth * 0.92,
    innerHeight * 0.88 * k
  );

  // Eager loading: image is loaded immediately
  $("#lbimg").innerHTML = art(cur, idx, "", "eager")
    .replace('tabindex="0"', "");

  const f = $("#lbimg .art");

  f.style.width = w + "px";
  f.style.height = "auto";

  wireImages($("#lbimg"));

  $("#lb .lb-x").focus();
}

const step = d => {
  idx = (idx + d + tot) % tot;
  show();
};

$("#lb .lb-p").onclick = () => step(-1);
$("#lb .lb-n").onclick = () => step(1);

$("#lb .lb-x").onclick = () =>
  $("#lb").classList.remove("on");

$("#lb").onclick = e => {
  if (e.target.id === "lb") {
    $("#lb").classList.remove("on");
  }
};


// =====================================================
// KEYBOARD
// =====================================================

addEventListener("keydown", e => {
  if ($("#lb").classList.contains("on")) {

    if (e.key === "Escape") {
      $("#lb").classList.remove("on");
    }

    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);

  } else if (e.key === "Escape") {
    menu(false);
  }
});


// =====================================================
// MENU
// =====================================================

function menu(o) {
  $("#nav").classList.toggle("open", o);

  $("#open").setAttribute("aria-expanded", o);

  document.body.style.overflow =
    o ? "hidden" : "";
}

$("#open").onclick = () => menu(true);
$("#close").onclick = () => menu(false);

$("#nav").addEventListener("click", e => {
  if (e.target.tagName === "A") menu(false);
});


// =====================================================
// ROUTER
// =====================================================

function route() {
  const h = location.hash.replace(/^#\/?/, "");
  const [a, b] = h.split("/");

  peek.classList.remove("on");

  if (a === "work") {
    project(b);
    scrollTo({ top: 0 });
    return;
  }

  home();

  const t = {
    works: "#works",
    about: "#about",
    contact: "#contact"
  }[a];

  requestAnimationFrame(() => {
    if (t) {
      document.querySelector(t)?.scrollIntoView();
    } else {
      scrollTo({ top: 0 });
    }
  });
}

addEventListener("hashchange", route);
route();
