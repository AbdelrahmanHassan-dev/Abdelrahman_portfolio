/* Portfolio upgrade. Load AFTER the main script in index.html. */
(() => {
  // ---------- 1. Wording: software engineer, not only backend ----------
  Object.assign(translations.en, {
    heroEyebrow: "Software engineer",
    backend: "Programming & frameworks",
    contactDesc: "I’m open to conversations about software engineering, interesting projects, and opportunities to learn and contribute.",
    awardDesc: "Also received a participation diploma at the regional competitive programming championship (product programming, June 2026)."
  });
  Object.assign(translations.ru, {
    heroEyebrow: "Инженер-программист",
    backend: "Программирование и фреймворки",
    contactDesc: "Буду рад обсудить разработку ПО, интересные проекты и возможности учиться и приносить пользу.",
    awardDesc: "Также получил диплом участника регионального чемпионата по программированию (продуктовое программирование, июнь 2026)."
  });
  Object.assign(translations.en, { focusValue: "Software Engineering" });
  Object.assign(translations.ru, { focusValue: "Разработка ПО" });
  const focus = document.querySelector('[data-i18n="focus"]').parentElement;
  focus.lastChild.remove();
  focus.insertAdjacentHTML("beforeend", ' · <span data-i18n="focusValue"></span>');
  document.querySelector('meta[name="description"]').content =
    "Abdelrahman Hassan — Software Engineer and Software Engineering student.";

  // ---------- 2. Two photos, first thing on the page ----------
  const hero = document.querySelector("#top .container");
  const intro = document.createElement("div");
  intro.className = "intro-col";
  intro.append(...hero.children);

  const photos = document.createElement("div");
  photos.className = "prints";
  const first = document.getElementById("aboutPhoto");
  first.closest(".col-lg-4").remove();
  document.querySelector("#about .col-lg-8").className = "col-12";

  const second = document.createElement("figure");
  second.className = "photo-slot";
  second.innerHTML = '<img src="images/me2.jpg" alt="Abdelrahman Hassan" onerror="this.parentElement.classList.add(\'empty\');this.parentElement.textContent=\'Add your photo: images/me2.jpg\'">';
  photos.append(first, second);
  hero.append(photos, intro);

  // ---------- 3. Portfolio look ----------
  const css = document.createElement("style");
  css.textContent = `
  .hero{padding:3.5rem 0 4.5rem;border-bottom:1px solid var(--line)}
  #top .container{display:grid;grid-template-columns:1fr 1.1fr;gap:4rem;align-items:center}
  #top h1{font-size:clamp(3rem,6vw,5.2rem)}
  .eyebrow{text-transform:none;letter-spacing:0;font-size:1.1rem}
  .prints{position:relative;aspect-ratio:1/1;width:100%;max-width:500px;margin:auto}
  .prints figure{position:absolute;margin:0;background:#fff;border:0;padding:10px 10px 38px;border-radius:4px;box-shadow:0 20px 45px rgba(0,0,0,.22);transition:transform .25s}
  .prints figure:first-child{width:66%;left:0;top:0;transform:rotate(-5deg)}
  .prints figure:last-child{width:55%;right:0;bottom:0;transform:rotate(6deg)}
  .prints figure:hover{transform:rotate(0) scale(1.03);z-index:2}
  .prints figure:after{content:"";position:absolute;top:-12px;left:35%;width:30%;height:26px;background:var(--accent-2);opacity:.75;transform:rotate(-3deg)}
  .prints .empty{color:#444}
  .section-kicker{display:none}
  #projects{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem}
  #projects>h2,#projects>p{grid-column:1/-1;margin-bottom:0}
  #projects .project{margin:0;padding:1.5rem;background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow)}
  #projects .project:nth-of-type(-n+2){grid-column:1/-1}
  #projects .project:nth-of-type(3) .col-md-8{width:100%}
  .timeline-item{border-top:0;border-left:3px solid var(--accent);padding-left:1.5rem}
  html.stickered,html.stickered *{cursor:none!important}
  .sticker,.stamp{position:fixed;left:0;top:0;z-index:60;pointer-events:none;font-size:42px;line-height:1;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 2px #fff) drop-shadow(0 3px 4px #0006)}
  .stamp{animation:fade 1.2s forwards}
  @keyframes fade{to{opacity:0;translate:0 -50px}}
  @media(max-width:850px){#top .container{grid-template-columns:1fr;gap:2.5rem}#projects{grid-template-columns:1fr}}
  `;
  document.head.append(css);

  // ---------- 4. Magic button: the mouse becomes a sticker ----------
  const faces = ["😎", "🚀", "💻", "⚽", "♟️", "🔥"];
  let face = 0, sticker = null;
  const place = (el, e) => el.style.transform = `translate(${e.clientX - 21}px,${e.clientY - 21}px)`;

  const move = e => place(sticker, e);
  const press = e => {
    move(e);
    const stamp = document.createElement("div");
    stamp.className = "stamp";
    stamp.textContent = faces[face];
    stamp.style.left = e.clientX - 21 + "px";
    stamp.style.top = e.clientY - 21 + "px";
    document.body.append(stamp);
    setTimeout(() => stamp.remove(), 1200);
    face = (face + 1) % faces.length;
    sticker.textContent = faces[face];
  };

  function toggleSticker() {
    if (sticker) {
      sticker.remove();
      sticker = null;
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", press);
    } else {
      sticker = document.createElement("div");
      sticker.className = "sticker";
      sticker.textContent = faces[face];
      place(sticker, { clientX: innerWidth / 2, clientY: innerHeight / 2 });
      document.body.append(sticker);
      addEventListener("pointermove", move);
      addEventListener("pointerdown", press);
    }
    document.documentElement.classList.toggle("stickered", !!sticker);
  }

  const off = document.createElement("button");
  off.className = "btn btn-light btn-sm ms-2";
  off.textContent = "Sticker 😎 on / off";
  off.onclick = toggleSticker;
  document.getElementById("secret").append(off);

  // After the Yandex login returns, the secret box is already open
  if (!document.getElementById("secret").hidden) toggleSticker();

  applyLanguage(currentLang);
  applyTheme(currentTheme);
})();
