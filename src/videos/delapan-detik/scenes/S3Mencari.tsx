import React from "react";
import {ScenePlaceholder} from "../components/ScenePlaceholder";
import {scenes} from "../scenes";

export const S3Mencari: React.FC = () => (
  <ScenePlaceholder
    code="S3"
    title="Mencari"
    from={scenes.s3.from}
    duration={scenes.s3.duration}
    onScreen={["Calon klien mencari perusahaannya."]}
    needs={["3d/CityScene (kamera turun ke lobi)", "3d/Phone (kolom pencarian mengetik)"]}
  />
);
