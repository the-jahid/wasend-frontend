import type { ResolvedTheme } from "./theme-constants";

/**
 * Clerk renders its own surfaces (the UserButton popover, modals) and derives
 * alpha scales from these values at runtime, so they must be concrete colours —
 * `var(--app-*)` would not parse. Keep them in step with dashboard.css.
 */
const palettes = {
  light: {
    colorPrimary: "#0b4fe8",
    colorPrimaryForeground: "#ffffff",
    colorBackground: "#ffffff",
    colorForeground: "#1a1a1a",
    colorMutedForeground: "#585858",
    colorInput: "#ffffff",
    colorInputForeground: "#1a1a1a",
    colorBorder: "#e4e4e4",
    colorNeutral: "#1a1a1a",
    colorShadow: "#1a1a1a",
  },
  dark: {
    colorPrimary: "#8fd3ff",
    colorPrimaryForeground: "#000000",
    colorBackground: "#101010",
    colorForeground: "#ededed",
    colorMutedForeground: "#b8b8b8",
    colorInput: "#000000",
    colorInputForeground: "#ededed",
    colorBorder: "#383838",
    colorNeutral: "#ffffff",
    colorShadow: "#000000",
  },
} as const;

export function clerkAppearance(theme: ResolvedTheme, avatarSize = 34) {
  return {
    variables: { ...palettes[theme] },
    elements: {
      avatarBox: { height: avatarSize, width: avatarSize },
      // The account popover shows the person's name and email: not for Google Translate.
      userPreviewTextContainer: "notranslate",
    },
  };
}
