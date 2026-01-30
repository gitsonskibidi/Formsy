/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    // Wykluczamy stronę Bootstrap z przetwarzania Tailwind
    '!./app/bootstrap/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // Preflight może kolidować z Bootstrapem, ale działa dobrze dla innych stron
  corePlugins: {
    preflight: true,
  },
  theme: {
    extend: {},
  },
  plugins: [],
}
