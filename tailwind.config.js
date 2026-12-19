// Configuración de Tailwind de StatBench360.
// Para regenerar los estilos tras añadir clases nuevas en index.html:
//   npx tailwindcss@3 -c tailwind.config.js -i tailwind.src.css -o tailwind.css --minify
module.exports = Object.assign({
            theme: {
                extend: {
                    colors: {
                        lasalle: {
                            blue: '#002B66',
                            darkblue: '#001A40',
                            navy: '#00122E',
                            yellow: '#FFCC00',
                            yellowhover: '#E6B800',
                            gold: '#D4AF37'
                        }
                    }
                }
            }
        }, { content: ['./index.html'] });
