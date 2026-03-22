import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        sand: "#ede4d6",
        parchment: "#faf5ee",
        ink: "#211c19",
        bronze: "#8a5a3c",
        olive: "#6d7157",
        surface: "#fffdfa",
        muted: "#6f645e",
        line: "rgba(58, 45, 38, 0.14)"
      },
      fontFamily: {
        display: ['"Iowan Old Style"', '"Palatino Linotype"', '"Book Antiqua"', "Palatino", "serif"],
        body: ['"Palatino Linotype"', '"Book Antiqua"', "Palatino", '"Iowan Old Style"', "Georgia", "serif"]
      },
      boxShadow: {
        card: "0 24px 48px rgba(33, 28, 25, 0.08)",
        shell: "0 18px 40px rgba(33, 28, 25, 0.08)"
      },
      maxWidth: {
        layout: "76rem",
        prose: "42rem"
      },
      borderRadius: {
        shell: "2rem"
      }
    }
  },
  plugins: []
};

export default config;
