import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {AudioLayer} from "../../siteworthy-kit/AudioLayer";
import {ThemeProvider} from "../../siteworthy-kit/theme";
import {audioEnabled, music, sfxCues, voCues} from "./audio";
import {BRAND} from "./assets";
import {WatermarkWide} from "./components/WatermarkWide";
import {fonts} from "./fonts";
import {scenes} from "./scenes";
import {SceneCta} from "./scenes/SceneCta";
import {SceneHarga} from "./scenes/SceneHarga";
import {SceneHook} from "./scenes/SceneHook";
import {SceneKosong} from "./scenes/SceneKosong";
import {SceneMobile} from "./scenes/SceneMobile";
import {SceneSitoMuncul} from "./scenes/SceneSitoMuncul";
import {SceneTidakBisaMasuk} from "./scenes/SceneTidakBisaMasuk";
import {SceneWebsiteDemo} from "./scenes/SceneWebsiteDemo";
import {theme as baseTheme} from "./theme";

const theme = {...baseTheme, fonts};

export const GedungTanpaPintu: React.FC = () => (
  <ThemeProvider theme={theme}>
    <AbsoluteFill style={{backgroundColor: theme.colors.bg}}>
      <Sequence name="S1 Hook" from={scenes.hook.from} durationInFrames={scenes.hook.duration}>
        <SceneHook />
      </Sequence>
      <Sequence name="S2 Tidak bisa masuk" from={scenes.tidakBisaMasuk.from} durationInFrames={scenes.tidakBisaMasuk.duration}>
        <SceneTidakBisaMasuk />
      </Sequence>
      <Sequence name="S3 Kosong" from={scenes.kosong.from} durationInFrames={scenes.kosong.duration}>
        <SceneKosong />
      </Sequence>
      <Sequence name="S4 Sito muncul" from={scenes.sitoMuncul.from} durationInFrames={scenes.sitoMuncul.duration}>
        <SceneSitoMuncul />
      </Sequence>
      <Sequence name="S5 Website demo" from={scenes.websiteDemo.from} durationInFrames={scenes.websiteDemo.duration}>
        <SceneWebsiteDemo />
      </Sequence>
      <Sequence name="S6 Mobile" from={scenes.mobile.from} durationInFrames={scenes.mobile.duration}>
        <SceneMobile />
      </Sequence>
      <Sequence name="S7 Harga" from={scenes.harga.from} durationInFrames={scenes.harga.duration}>
        <SceneHarga />
      </Sequence>
      <Sequence name="S8 CTA" from={scenes.cta.from} durationInFrames={scenes.cta.duration}>
        <SceneCta />
      </Sequence>

      {/* Di luar Sequence = frame global. Scene 7-8 latarnya navy, jadi tinta watermark dibalik mulai frame 630. */}
      <WatermarkWide logoFile={BRAND.logo} darkFrom={scenes.harga.from} />
      <AudioLayer vo={voCues} sfx={sfxCues} music={music} enabled={audioEnabled} />
    </AbsoluteFill>
  </ThemeProvider>
);
