import React from "react";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE, SIZES} from "../layout";

// Label wajib di scene 5-6 (Inter 400, 32 px, navy 70%), diam di pojok kanan atas.
export const DemoLabel: React.FC = () => {
  const theme = useTheme();
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top,
        right: SAFE.right,
        fontFamily: theme.fonts.body,
        fontWeight: 400,
        fontSize: SIZES.label,
        color: `${theme.colors.text}B3`, // 70%
      }}
    >
      Contoh demo. Fitur mengikuti paket.
    </div>
  );
};
