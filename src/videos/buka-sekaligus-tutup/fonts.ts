import {loadFont as loadManrope} from "@remotion/google-fonts/Manrope";
import {loadFont as loadInter} from "@remotion/google-fonts/Inter";

const manrope = loadManrope("normal", {weights: ["800"], subsets: ["latin"]});
const inter = loadInter("normal", {weights: ["600"], subsets: ["latin"]});

// Dipakai SignBoard: tunggu font siap sebelum menggambar teks ke canvas
export const waitForHeading = manrope.waitUntilDone;

export const fonts = {
  heading: manrope.fontFamily,
  body: inter.fontFamily,
  button: manrope.fontFamily, // konsep: CTA pakai Manrope 800
};
