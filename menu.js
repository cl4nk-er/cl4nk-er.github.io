// The top of every page. New menu entry: copy a line. [name, link]
const menu = [
  ["About", "index.html"],
  ["Setup", "setup.html"],
  ["Projects", "projects.html"],
  ["GitHub", "https://github.com/cl4nk-er"],
];

const here = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
const entries = menu.map(([name, link]) =>
  link === here + ".html" ? `<b aria-current="page">[${name}]</b>` : `<a href="${link}">[${name}]</a>`
);
document.write(`<header><div class="bar"><span>cl4nk</span><span>-er</span></div><nav>${entries.join(" ")}</nav></header>`);

// The day this page was last put online, from the server.
function updated() {
  const day = new Date(document.lastModified);
  document.write("Last updated: " + day.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
}
