import React from "react";
import {AbsoluteFill} from "remotion";
import {CaptionBox} from "../components/CaptionBox";
import {PlaceholderTag} from "../components/PlaceholderTag";
import {sceneBg} from "../theme";

// S3 · 6-9 dtk · frame 180-270
// TODO 3D: tanda tanya 3D melayang, papan info kosong, Calon Klien berbalik pergi.
// VO: "Layanan? Harga? Kontak? Kosong."  SFX: 04-empty (f180 = lokal f0)
export const SceneKosong: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: sceneBg.kosong}}>
    <CaptionBox text="Layanan? Harga? Kontak?" delay={6} />
    <PlaceholderTag label="S3 · 3D: tanda tanya + papan info kosong" />
  </AbsoluteFill>
);
