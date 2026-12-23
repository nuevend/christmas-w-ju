const SVG_NS = "http://www.w3.org/2000/svg";
const find = (selector) => document.querySelector(selector);

function createSvg(tag, attributes, parent) {
  const element = document.createElementNS(SVG_NS, tag);
  Object.entries(attributes).forEach(([key, value]) =>
    element.setAttribute(key, value)
  );
  parent.append(element);
  return element;
}

function addGift({ page, label, x, y, width, height, rotate, image, outline }) {
  const box = find("#gifts");
  const clip = createSvg("clipPath", { id: `clip-${page}` }, box);
  createSvg("polygon", { points: outline }, clip);

  const gift = createSvg(
    "g",
    {
      class: "g",
      tabindex: 0,
      role: "link",
      "aria-label": label
    },
    box
  );

  const turned = createSvg(
    "g",
    {
      transform: `rotate(${rotate} ${x + width / 2} ${y + height / 2})`
    },
    gift
  );

  const clipped = createSvg(
    "g",
    { "clip-path": `url(#clip-${page})` },
    turned
  );

  createSvg("image", { href: image, x, y, width, height }, clipped);
  createSvg("title", {}, gift).textContent = label;

  const openGift = () => (location.hash = page);

  gift.addEventListener("click", openGift);

  gift.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openGift();
    }
  });
}

function openBox(event) {
  const box = event.currentTarget;

  box.classList.add("go");

  setTimeout(() => {
    location.hash = "box";
    box.classList.remove("go");
  }, 600);
}

function showPreview(container, { src, link, title, linkText }) {
  find(container).innerHTML = `
    <iframe
      src="${src}"
      title="${title}"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen>
    </iframe>

    <a class="btn"
       href="${link}"
       target="_blank"
       rel="noopener">
       ${linkText}
    </a>
  `;
}

const shuffle = (list) =>
  [...list].sort(() => Math.random() - 0.5);

function randomSpots(count) {
  const spots = [];

  for (
    let attempt = 0;
    spots.length < count && attempt < 20000;
    attempt++
  ) {
    const x = 9 + Math.random() * 65;
    const y = 42 + Math.random() * 40;

    const gap =
      attempt < 6000 ? 14 :
      attempt < 12000 ? 11 : 8;

    if (
      spots.every(
        (s) => Math.hypot(s.x - x, (s.y - y) * 1.27) > gap
      )
    ) {
      spots.push({ x, y });
    }
  }

  return spots;
}

function openNote(star, note) {
  const dialog = find("#note");

  dialog.style.background = star.color;
  dialog.style.color =
    star.name === "dark blue" ? "#fff" : "#2a2540";

  dialog.querySelector("h3").textContent =
    `open me when ${note.when}`;

  dialog.querySelector("p").textContent = note.message;

  dialog.showModal();
}

function fillJar() {
  const jar = find("#jar");

  jar.querySelectorAll(".s").forEach((star) => star.remove());

  const spots = randomSpots(NOTES.length);
  const notes = shuffle(NOTES);

  const stars = shuffle(
    spots.map((_, i) => STARS[i % STARS.length])
  );

  spots.forEach(({ x, y }, i) => {
    const star = stars[i];

    const button = document.createElement("button");

    button.className = "s";

    button.setAttribute("aria-label", `${star.name} star`);

    button.style.cssText = `
      left: ${x}%;
      top: ${y}%;
      rotate: ${Math.floor(Math.random() * 360)}deg;
      clip-path: polygon(${star.outline});
    `;

    button.innerHTML = `<img src="${star.image}" alt="">`;

    button.addEventListener("click", () => {
      button.classList.add("read");
      openNote(star, notes[i]);
    });

    jar.append(button);
  });
}

function showPage() {
  const name = location.hash.slice(1);

  const page = document.querySelector(
    `section[id="${name}"]`
  )
    ? name
    : "home";

  document.querySelectorAll("section").forEach((section) => {
    section.classList.toggle("on", section.id === page);
  });

  find("#note").close();

  if (page === "flower") {
    growBouquet(find("#f"));
  }

  scrollTo(0, 0);
}

GIFTS.forEach(addGift);
fillJar();

showPreview("#m", {
  src: "https://open.spotify.com/embed/playlist/2F5WPgfhuJWjXcd2i1X0EX?utm_source=generator&si=bb6d2ca4dedf4958",
  link: "https://open.spotify.com/playlist/2F5WPgfhuJWjXcd2i1X0EX",
  title: "Spotify Music Playlist",
  linkText: "open on spotibai"
});

showPreview("#d", {
  src: "https://www.desmos.com/calculator/lfoubm29xc?embed",
  link: "https://www.desmos.com/calculator/lfoubm29xc",
  title: "Desmos Graph",
  linkText: "open in dezmoz"
});

find("#closed").addEventListener("click", openBox);
find("#mix").addEventListener("click", fillJar);
find("#regrow").addEventListener("click", () => {
  growBouquet(find("#f"));
});

window.addEventListener("hashchange", showPage);

showPage();
