// Builds the page from the lists in games.js and experience.js.

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function factList(facts) {
  return el("dl", {}, ...facts.map(([label, value]) =>
    el("div", {}, el("dt", { textContent: label }), el("dd", { textContent: value }))));
}

function linkRow(links) {
  return el("p", { className: "links" }, ...links.map(([label, href]) =>
    el("a", { href, textContent: label })));
}

function screenshotRow(game) {
  const [width, height] = game.size;
  const row = el("div", { className: width > height ? "shots wide" : "shots" }, ...game.screenshots.map(([file, alt]) => {
    const src = `assets/${game.id}/${file}`;
    const button = el("button", { type: "button" }, el("img", { width, height, loading: "lazy", src, alt }));
    button.addEventListener("click", () => openViewer(src, alt));
    return button;
  }));
  row.style.setProperty("--columns", game.screenshots.length);
  return row;
}

function gameSection(game) {
  const text = el("div", { className: "text" },
    el("h2", { textContent: game.title }),
    el("p", { textContent: game.summary }));

  if (game.built.length) {
    text.append(el("ul", {}, ...game.built.map(line => el("li", { textContent: line }))));
  }
  if (game.links.length) {
    text.append(linkRow(game.links));
  }
  if (game.availability) {
    text.append(el("p", { textContent: game.availability }));
  }

  const section = el("section", { id: game.id, className: "game" }, text, factList(game.facts));
  if (game.screenshots.length) section.append(screenshotRow(game));
  return section;
}

function projectEntry(project) {
  const entry = el("li", { id: project.id },
    el("h3", { textContent: project.title }),
    el("p", { textContent: project.summary }),
    el("p", { className: "credit", textContent: project.credit }));
  if (project.links.length) entry.append(linkRow(project.links));
  return entry;
}

function jobEntry(job) {
  const entry = el("li", {},
    el("p", { className: "dates", textContent: job.dates }),
    el("div", {},
      el("h3", { textContent: job.company }),
      el("p", { textContent: job.title })));
  if (job.projects.length) {
    entry.append(el("ul", {}, ...job.projects.map(id => {
      const project = [...GAMES, ...MORE_PROJECTS].find(item => item.id === id);
      return el("li", {}, el("a", { href: `#${id}`, textContent: project.title }));
    })));
  }
  return entry;
}

const viewer = document.getElementById("viewer");

function openViewer(src, alt) {
  Object.assign(viewer.querySelector("img"), { src, alt });
  viewer.showModal();
}

// A click on the dark area around the screenshot closes it. Escape already does.
viewer.addEventListener("click", event => {
  if (event.target === viewer) viewer.close();
});

document.getElementById("games").append(...GAMES.map(gameSection));
document.getElementById("project-list").append(...MORE_PROJECTS.map(projectEntry));
document.getElementById("job-list").append(...EXPERIENCE.map(jobEntry));

// The entries didn't exist when the browser first looked for the #game in the address.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
