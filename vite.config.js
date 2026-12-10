import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        busqueda: resolve(__dirname, 'busqueda.html'),
        categorias: resolve(__dirname, 'categorias.html'),
        destacados: resolve(__dirname, 'destacados.html'),
        recomendacion: resolve(__dirname, 'recomendacion-semana.html'),
        micuenta: resolve(__dirname, 'mi-cuenta.html'),
        sobrenosotros: resolve(__dirname, 'sobre-nosotros.html'),
        ayuda: resolve(__dirname, 'ayuda.html'),
        accion: resolve(__dirname, 'categorias/accion-aventura.html'),
        rol: resolve(__dirname, 'categorias/rol-estrategia.html'),
        deportes: resolve(__dirname, 'categorias/deportes.html'),
        indie: resolve(__dirname, 'categorias/indie.html'),
        multijugador: resolve(__dirname, 'categorias/multijugador.html'),
        juego: resolve(__dirname, 'juego/ejemplo.html'),
      },
    },
  },
});
