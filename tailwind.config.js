/* Estilos: node_modules no se sube; regenera assets/css/tw.css con el comando del README. */
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  darkMode: 'class',
  theme: {
    extend: {
      // El negro del sitio es azul marino: cambia aquí y en assets/css/ea.css.
      colors: { black: '#0b1f4d', neutral: { 900: '#0f2150' } },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        handwritten: ['"Homemade Apple"', 'cursive']
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
