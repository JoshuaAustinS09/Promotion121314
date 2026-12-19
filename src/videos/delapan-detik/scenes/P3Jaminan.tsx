import React from "react";
import {ScenePlaceholder} from "../components/ScenePlaceholder";
import {scenes} from "../scenes";

export const P3Jaminan: React.FC = () => (
  <ScenePlaceholder
    code="P3"
    title="Jaminan"
    from={scenes.p3.from}
    duration={scenes.p3.duration}
    onScreen={["7 hari", "Revisi 1x"]}
    needs={["2d/Chips (pop bergantian)", "3d/SitoMesh (jempol)"]}
  />
);
