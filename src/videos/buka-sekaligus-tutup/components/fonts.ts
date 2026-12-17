import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

export const manrope = loadManrope("normal", { weights: ["800"], subsets: ["latin"] }).fontFamily;
export const inter = loadInter("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily;
