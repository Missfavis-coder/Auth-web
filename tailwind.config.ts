import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        dela: ["var(--font-dela-gothic-one)"],
      },
      colors: {
        primary: {
          DEFAULT: "#8437d5",
          lighter: "#b589e9",
          light: "#9960de",
          bold: "#5d2495",
          bolder: "#3a1460",
          50: "#f3ecfc",
          100: "#e6d7f8",
          200: "#d1b5f2",
          300: "#b589e9",
          400: "#9960de",
          500: "#8437d5",
          600: "#722db6",
          700: "#5d2495",
          800: "#491b77",
          900: "#3a1460",
          950: "#1f0832",
        },
        secondary: {
          DEFAULT: "#0f0626",
          lighter: "#9992bb",
          light: "#6b5e91",
          bold: "#423a54",
          bolder: "#0f0626",
          50: "#f4f4f9",
          100: "#e9e8f0",
          200: "#d7d6e5",
          300: "#bbb8d2",
          400: "#9992bb",
          500: "#7e74a6",
          600: "#6b5e91",
          700: "#5b4f77",
          800: "#4d4363",
          900: "#423a54",
          950: "#0f0626",
        },
        tertiary: "#f12f7c",
        accent: "#8437d5",
        success: "#22c55e",
        error: "#dc2626",
        background: "#ffffff",
        "background-2": "#ffffff",
        "on-background": "#2a2a2a",
        "on-secondary": "#f7eeff",
        "on-primary": "#ffffff",
        textfield: "#f5f5f5",
        "field-text": "#9ca3af",
        "border-input": "#e5e7eb",
      },
      animation: {
        "gradient-x": "gradient-x 15s ease infinite",
        "gradient-y": "gradient-y 15s ease infinite",
        "gradient-xy": "gradient-xy 15s ease infinite",
        gradient: "gradient 8s linear infinite",
        scroll: "scroll 40s linear infinite",
        shimmer: "shimmer 1.5s infinite",
        "ripple-1": "ripple 6s ease-out infinite",
        "ripple-2": "ripple 6s ease-out infinite 2s",
        "ripple-3": "ripple 6s ease-out infinite 4s",
      },
      keyframes: {
        "gradient-y": {
          "0%, 100%": {
            "background-size": "400% 400%",
            "background-position": "center top",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "center center",
          },
        },
        "gradient-x": {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        "gradient-xy": {
          "0%, 100%": {
            "background-size": "400% 400%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        gradient: {
          "0%, 100%": {
            "background-position": "0% center",
          },
          "50%": {
            "background-position": "100% center",
          },
        },
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(calc(-400px * 5 - 1.5rem * 5))" },
        },
        shimmer: {
          "100%": {
            transform: "translateX(100%)",
          },
        },
        ripple: {
          "0%": {
            transform: "scale(0.8) translateX(-30%)",
            opacity: "0.2",
          },
          "25%": {
            transform: "scale(1.0) translateX(20%)",
            opacity: "0.15",
          },
          "50%": {
            transform: "scale(1.2) translateX(40%)",
            opacity: "0.1",
          },
          "75%": {
            transform: "scale(1.4) translateX(-20%)",
            opacity: "0.05",
          },
          "100%": {
            transform: "scale(1.6) translateX(-50%)",
            opacity: "0",
          },
        },
      },
      spacing: {
        '50': '12.5rem',
        '70': '17.5rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;