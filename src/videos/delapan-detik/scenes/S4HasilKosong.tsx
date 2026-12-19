import React from "react";
import {ScenePlaceholder} from "../components/ScenePlaceholder";
import {scenes} from "../scenes";

export const S4HasilKosong: React.FC = () => (
  <ScenePlaceholder
    code="S4"
    title="Hasil kosong"
    from={scenes.s4.from}
    duration={scenes.s4.duration}
    onScreen={["Hanya akun lama. Dua tahun tanpa kabar."]}
    needs={["3d/Phone (miring, kartu akun lama)", "2d/Countdown 8 ke 4"]}
    countdownFrom={8}
  />
);
