# Mi equipamiento deportivo · Galería en Angular

Actividad 2 de *Desarrollo de aplicaciones en red* (Jorge Rueda Pérez).
SPA en Angular 22 con componentes standalone: galería, tarjeta de imagen y visor ampliado.

## Ejecutar en local
```bash
npm install
npm start          # http://localhost:4200
npm test           # pruebas unitarias (Vitest)
```

## Publicar en GitHub Pages
1. Crear en GitHub el repositorio `galeria-angular` (público) y subir el código:
   ```bash
   git init && git add . && git commit -m "Galería de imágenes en Angular"
   git branch -M main
   git remote add origin https://github.com/darkmotive/galeria-angular.git
   git push -u origin main
   ```
2. Desplegar (el builder `angular-cli-ghpages` ya está configurado en `angular.json`):
   ```bash
   npx ng deploy --base-href=/galeria-angular/
   ```
3. En *Settings > Pages* del repositorio, elegir la rama `gh-pages` como origen.
4. La URL pública queda en `https://darkmotive.github.io/galeria-angular/`.
