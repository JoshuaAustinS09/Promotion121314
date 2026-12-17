import {loadFont as loadManrope} from "@remotion/google-fonts/Manrope";
import {loadFont as loadInter} from "@remotion/google-fonts/Inter";

const manrope = loadManrope("normal", {weights: ["800"], subsets: ["latin"]});
const inter = loadInter("normal", {weights: ["600"], subsets: ["latin"]});

export const fonts = {
  heading: manrope.fontFamily,
  body: inter.fontFamily,
  button: manrope.fontFamily, // konsep: CTA pakai Manrope 800
};
