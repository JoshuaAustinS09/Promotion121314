import React from "react";
import {ScenePlaceholder} from "../components/ScenePlaceholder";
import {scenes} from "../scenes";

export const CTA: React.FC = () => (
  <ScenePlaceholder
    code="CTA"
    title="CTA"
    from={scenes.cta.from}
    duration={scenes.cta.duration}
    onScreen={["DM Siteworthy", "Kirim DM Sekarang"]}
    needs={["2d/CtaPanel + tombol (ditekan f840)", "3d/SitoMesh (menunjuk tombol)", "3d/CityScene blur ringan"]}
  />
);
