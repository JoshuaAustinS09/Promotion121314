import React from "react";
import {ScenePlaceholder} from "../components/ScenePlaceholder";
import {scenes} from "../scenes";

export const S5Twist: React.FC = () => (
  <ScenePlaceholder
    code="S5"
    title="Twist"
    from={scenes.s5.from}
    duration={scenes.s5.duration}
    onScreen={["Bukan harga. Bukan kualitas. Tapi bukti."]}
    needs={["2d/Countdown 4 ke 0", "2d/Chips kartu centang (Layanan, Portofolio, Kontak)", "3d/Contract mendarat f480", "2d/CeoSprite menunduk"]}
    countdownFrom={4}
  />
);
