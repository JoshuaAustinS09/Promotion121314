import {loadFont as loadHeading} from "@remotion/google-fonts/Manrope";
import {loadFont as loadBody} from "@remotion/google-fonts/Inter";

// Manrope 800 (hook, harga) + Inter 400 (label) dan 600 (caption, tombol), sesuai tabel Tipografi.
const heading = loadHeading("normal", {weights: ["800"], subsets: ["latin"]});
const body = loadBody("normal", {weights: ["400", "600"], subsets: ["latin"]});

export const fonts = {
  heading: heading.fontFamily,
  body: body.fontFamily,
  button: body.fontFamily,
};
