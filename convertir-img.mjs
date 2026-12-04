import { readFileSync, writeFileSync } from "fs";

const FILES = [
  "./public/data/products.json",
  "./src/componets/Header/Header.jsx",
  "./src/componets/Loading/Loading.jsx",
];

const cache = {};
const toDirect = async (url) => {
  if (cache[url]) return cache[url];
  const html = await (await fetch(url)).text();
  const m =
    html.match(/property="og:image"\s+content="([^"]+)"/) ||
    html.match(/content="([^"]+)"\s+property="og:image"/);
  cache[url] = m ? m[1] : url;
  console.log(url, "->", cache[url]);
  return cache[url];
};

for (const file of FILES) {
  let text = readFileSync(file, "utf8");
  const urls = [...new Set(text.match(/https:\/\/ibb\.co\/\w+/g) || [])];
  for (const u of urls) text = text.replaceAll(u, await toDirect(u));
  text = text.replace(
    /import logo from ("https:\/\/i\.ibb\.co[^"]+");/,
    "const logo = $1;",
  );
  writeFileSync(file, text);
}
