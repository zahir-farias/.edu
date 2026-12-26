/* Estilos: node_modules no se sube; regenera assets/css/tw.css con el comando del README. */
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        handwritten: ['"Homemade Apple"', 'cursive']
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
