import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { espresso: "#2B1810", roast: "#5A3320", oat: "#F3E7D3", saffron: "#E3A02C", fig: "#7A2E3A", sage: "#5E7A5B" },
    fontFamily: { display: ["var(--font-display)", "Georgia", "serif"], body: ["var(--font-body)", "system-ui", "sans-serif"] },
  } },
  plugins: [],
};
export default config;
