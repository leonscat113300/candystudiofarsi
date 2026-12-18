import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and prepares GitHub Pages static fallbacks.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '', 'utf8');
            fs.writeFileSync(path.resolve(distDir, 'CNAME'), 'candystudio.ir\n', 'utf8');
            const fallbackHtml = path.resolve(distDir, '404.html');
            fs.writeFileSync(
              fallbackHtml,
              `<!doctype html>
<html lang="fa" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>کندی گیم</title>
    <script>
      (function () {
        var path = window.location.pathname || '/';
        var search = window.location.search || '';
        var origin = window.location.origin;

        function go(prefix, routePath) {
          if (routePath.charAt(0) !== '/') routePath = '/' + routePath;
          window.location.replace(origin + prefix + '/#' + routePath + search);
        }

        var repoBases = ['/candyteam', '/candygamefarsi'];
        for (var i = 0; i < repoBases.length; i++) {
          var repoBase = repoBases[i];
          if (path === repoBase || path.indexOf(repoBase + '/') === 0) {
            go(repoBase, path.slice(repoBase.length) || '/');
            return;
          }
        }

        if (window.location.hostname.slice(-10) === '.github.io') {
          var segs = path.split('/').filter(Boolean);
          var knownRootRoutes = { games: 1, about: 1, contact: 1, admin: 1 };
          if (segs.length > 0 && !knownRootRoutes[segs[0].toLowerCase()] && segs[0].indexOf('.') === -1) {
            var candidate = '/' + segs[0];
            fetch(origin + candidate + '/index.html', { method: 'HEAD' })
              .then(function (res) {
                if (res.ok) {
                  var rest = '/' + segs.slice(1).join('/');
                  go(candidate, rest);
                } else {
                  go('', path);
                }
              })
              .catch(function () {
                go('', path);
              });
            return;
          }
        }

        go('', path);
      })();
    </script>
  </head>
  <body style="background:#151123;color:#e7defa;font-family:'Vazirmatn',system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;">
    یه لحظه، داریم می‌ریم تو کندی گیم...
  </body>
</html>
`,
              'utf8'
            );
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
              return 'firebase-vendor';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
