// The menu on every page. New entry: copy a line. [icon in img/, name, link]
const menu = [
  ["house", "about", "index.html"],
  ["cisco", "setup", "setup.html"],
  ["folder", "projects", "projects.html"],
  ["globe", "github", "https://github.com/cl4nk-er"],
];

const here = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
const entries = menu.map(([icon, name, link]) => {
  const current = link === here + ".html" ? ' aria-current="page"' : "";
  return `<li><a href="${link}"${current}><img src="img/${icon}.png" alt="">${name}</a></li>`;
});
document.write(`<nav><b>menu</b><ul>${entries.join("")}</ul></nav>`);
