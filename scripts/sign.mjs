import ot from "opentype.js";
import fs from "node:fs";
const fonts = ["latin", "vietnamese", "latin-ext"].map((name) =>
  ot.parse(
    new Uint8Array(
      fs.readFileSync(
        "node_modules/@fontsource/barlow-condensed/files/barlow-condensed-" +
          name +
          "-800-normal.woff",
      ),
    ).buffer,
  ),
);
for (const [id, str] of ["PHỞ NGUYỄN", "?"].entries()) {
  let x = 0;
  let paths = Array.from(str, (c) => {
    const f = fonts.find((f) => f.hasChar(c));
    const d = f.getPath(c, x, 0, 100).toSVG();
    x += f.getAdvanceWidth(c, 100);
    return d;
  }).join("");
  fs.writeFileSync(
    "public/sign" + id + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg">' + paths + "</svg>",
  );
}
