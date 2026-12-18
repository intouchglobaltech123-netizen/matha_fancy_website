import localFont from "next/font/local";

const rosarivo = localFont({
  variable: "--font-rosarivo", display: "swap", adjustFontFallback: "Times New Roman",
  src: [
    { path: "../fonts/rosarivo-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/rosarivo-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
});
const hanken = localFont({ variable: "--font-hanken", display: "swap", src: "../fonts/hanken-grotesk-latin-wght-normal.woff2", weight: "100 900" });
// The rupee sign lives in the extended file, so it is asked for only where it is needed.
const hankenExt = localFont({
  variable: "--font-hanken-ext", display: "swap", preload: false, adjustFontFallback: false, weight: "100 900",
  src: "../fonts/hanken-grotesk-latin-ext-wght-normal.woff2",
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+1E00-1E9F, U+20A0-20C0" }],
});
const tamil = localFont({ variable: "--font-tamil-serif", display: "swap", preload: false, adjustFontFallback: false, src: "../fonts/noto-serif-tamil-tamil-400-normal.woff2", weight: "400" });

export const fontVariables = [rosarivo, hanken, hankenExt, tamil].map((font) => font.variable).join(" ");
