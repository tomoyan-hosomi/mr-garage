import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    dark: "#003366", // Navy blue from reference
                    light: "#f8fafc",
                    gold: "#D4AF37", // Gold for text/accents
                    accent: "#D4AF37", // Use gold as main accent
                },
            },
            fontFamily: {
                sans: ["var(--font-noto-sans-jp)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
