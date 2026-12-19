import React from "react";
import {ScenePlaceholder} from "../components/ScenePlaceholder";
import {scenes} from "../scenes";

export const S1Hook: React.FC = () => (
  <ScenePlaceholder
    code="S1"
    title="Hook"
    from={scenes.s1.from}
    duration={scenes.s1.duration}
    onScreen={["8 detik. Kontrak Rp2 miliar pindah."]}
    needs={["3d/CityScene (kamera terbang)", "3d/Digit8 (angka 8 retak)", "3d/Contract (melesat antar gedung)"]}
  />
);
