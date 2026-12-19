import React from "react";
import {ScenePlaceholder} from "../components/ScenePlaceholder";
import {scenes} from "../scenes";

export const P1Reveal: React.FC = () => (
  <ScenePlaceholder
    code="P1"
    title="Reveal"
    from={scenes.p1.from}
    duration={scenes.p1.duration}
    onScreen={["Siteworthy", "Bisnis Anda mudah dicek."]}
    needs={["3d/SitoMesh (melompat masuk)", "logo Siteworthy (pertama kali muncul)"]}
  />
);
