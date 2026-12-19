import React from "react";
import {ScenePlaceholder} from "../components/ScenePlaceholder";
import {scenes} from "../scenes";

export const S2CeoYakin: React.FC = () => (
  <ScenePlaceholder
    code="S2"
    title="CEO yakin"
    from={scenes.s2.from}
    duration={scenes.s2.duration}
    onScreen={["CEO ini yakin menang.", "Proposal terlengkap"]}
    needs={["3d/MeetingRoom", "2d/CeoSprite (mengetuk meja, melirik jam)", "chip kecil"]}
  />
);
