import React from "react";
import {SitusWarung} from "./SitusWarung";

const FRAME = "#1D232B";

// Grup laptop + HP, ukuran kanvas 1660x850
export const Perangkat: React.FC<{scroll: number}> = ({scroll}) => (
  <div style={{position: "relative", width: 1660, height: 850}}>
    <div style={{position: "absolute", left: 80, top: 0, padding: 20, background: FRAME, borderRadius: "26px 26px 0 0"}}>
      <SitusWarung scroll={scroll} />
    </div>
    <div style={{position: "absolute", left: 0, top: 790, width: 1400, height: 36, background: "linear-gradient(#C9CED4, #8D949C)", borderRadius: "4px 4px 30px 30px"}}>
      <div style={{width: 220, height: 12, margin: "0 auto", background: "#7A818A", borderRadius: "0 0 14px 14px"}} />
    </div>

    <div style={{position: "absolute", left: 1270, top: 120, width: 343, height: 704, padding: 14, background: FRAME, borderRadius: 58, boxShadow: "0 30px 60px rgba(0,0,0,0.3)"}}>
      <div style={{width: 343, height: 704, borderRadius: 44, overflow: "hidden"}}>
        <div style={{transform: "scale(0.88)", transformOrigin: "top left"}}>
          <SitusWarung mobile scroll={scroll * 1.3} />
        </div>
      </div>
      <div style={{position: "absolute", top: 24, left: 130, width: 110, height: 28, borderRadius: 20, background: FRAME}} />
    </div>
  </div>
);
