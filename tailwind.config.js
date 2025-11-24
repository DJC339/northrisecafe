const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: [
    "./src/**/*.{html,njk,md}",
    "./src/**/*.11ty.js",
    "./.eleventy.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        heading: ["Fraunces", ...defaultTheme.fontFamily.serif],
      },
      colors: {
        espresso: "#4B2E2B",
        butter: "#F5D37D",
        sage: "#94A187",
        cream: "#FAF6F0",
        charcoal: "#1F1F1F",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
  ],
};
