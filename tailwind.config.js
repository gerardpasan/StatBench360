// Configuración de Tailwind de StatBench360.
// Para regenerar los estilos tras añadir clases nuevas en index.html:
//   npx tailwindcss@3 -c tailwind.config.js -i tailwind.src.css -o tailwind.css --minify
// Los grises (slate) y los colores de La Salle se leen de variables CSS (definidas en tailwind.src.css),
// para que las paletas que elige el usuario puedan cambiarlos. Sus valores por defecto son los de siempre.
const v = n => `rgb(var(--${n}) / <alpha-value>)`;
module.exports = {
    theme: {
        extend: {
            colors: {
                lasalle: { blue: v('ls-blue'), darkblue: v('ls-darkblue'), navy: v('ls-navy'), yellow: v('ls-yellow'), yellowhover: v('ls-yellowhover'), gold: v('ls-gold') },
                slate: { 50: v('sl-50'), 100: v('sl-100'), 200: v('sl-200'), 300: v('sl-300'), 400: v('sl-400'), 500: v('sl-500'), 600: v('sl-600'), 700: v('sl-700'), 800: v('sl-800'), 900: v('sl-900'), 950: v('sl-950') }
            }
        }
    },
    content: ['./index.html']
};
