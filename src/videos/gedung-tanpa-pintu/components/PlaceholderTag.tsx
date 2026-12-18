import React from "react";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SIZES} from "../layout";
import {SHOW_PLACEHOLDER_TAGS} from "../scenes";

// Kotak kecil di tengah atas: penanda scene ini masih placeholder. Matikan lewat SHOW_PLACEHOLDER_TAGS di scenes.ts.
export const PlaceholderTag: React.FC<{label: string}> = ({label}) => {
  const theme = useTheme();
  if (!SHOW_PLACEHOLDER_TAGS) return null;
  return (
    <div style={{position: "absolute", top: 8, left: 0, right: 0, display: "flex", justifyContent: "center"}}>
      <div
        style={{
          fontFamily: theme.fonts.body,
          fontWeight: 600,
          fontSize: SIZES.tag,
          color: theme.colors.primary,
          border: `2px dashed ${theme.colors.primary}`,
          borderRadius: 10,
          padding: "4px 12px",
          background: `${theme.colors.bg}CC`,
        }}
      >
        {label}
      </div>
    </div>
  );
};
