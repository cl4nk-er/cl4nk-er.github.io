// The menu on every page. New entry: copy a line. [icon in img/, name, link]
const menu = [
  ["house", "About", "index.html"],
  ["cisco", "Setup", "setup.html"],
  ["folder", "Projects", "projects.html"],
  ["globe", "GitHub", "https://github.com/cl4nk-er"],
];

const here = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
const entries = menu.map(([icon, name, link]) => {
  const current = link === here + ".html" ? ' aria-current="page"' : "";
  return `<li><a href="${link}"${current}><img src="img/${icon}.png" alt="">${name}</a></li>`;
});
document.write(`<nav class="window"><div class="title">Menu</div><ul>${entries.join("")}</ul></nav>`);

// The day this page was last put online, from the server.
function updated() {
  const day = new Date(document.lastModified);
  document.write("Last updated: " + day.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
}
