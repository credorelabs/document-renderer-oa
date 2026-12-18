// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: ["./src/**/*.{html,js}"],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }


module.exports = {
  content: [
    './src/**/*.{html,js,jsx,ts,tsx,mdx}',
    './examples/**/*.{html,js,jsx,ts,tsx,mdx}',
    './application/**/*.{html,js,jsx,ts,tsx}',
    './static/**/*.html'
  ],
  corePlugins: {
    preflight: false
  },
  theme: {
    extend: {}
  },
  plugins: []
};