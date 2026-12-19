import React from "react";
import {ScenePlaceholder} from "../components/ScenePlaceholder";
import {scenes} from "../scenes";

export const P2Harga: React.FC = () => (
  <ScenePlaceholder
    code="P2"
    title="Harga"
    from={scenes.p2.from}
    duration={scenes.p2.duration}
    onScreen={["Landing Page", "Mulai Rp500.000"]}
    needs={["2d/PriceCard (melayang miring)", "3d/SitoMesh (menunjuk kartu)"]}
  />
);
