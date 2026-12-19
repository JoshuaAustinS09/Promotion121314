// Konsep: Manrope ExtraBold (headline, angka, harga, chip) + Inter SemiBold (caption, tombol).
import {loadFont as loadHeading} from "@remotion/google-fonts/Manrope";
import {loadFont as loadBody} from "@remotion/google-fonts/Inter";

const heading = loadHeading("normal", {weights: ["800"], subsets: ["latin"]});
const body = loadBody("normal", {weights: ["600"], subsets: ["latin"]});

export const fonts = {
  heading: heading.fontFamily,
  body: body.fontFamily,
  button: body.fontFamily,
};
