import 'zone.js/node';
import { APP_BASE_HREF } from '@angular/common';
import { ngExpressEngine } from '@nguniversal/express-engine';
import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import { join } from 'node:path';
import { AppServerModule } from './src/main.server';
import crypto from 'crypto';

export function app(): express.Express {
  const server = express();
  const distFolder = join(process.cwd(), 'dist/portfolio/browser');
  const indexHtml = 'index.html'; // ton index

  // 🚀 Middlewares : compression pour les performances
  server.use(compression());

  // 🔒 Helmet pour la sécurité et CSP
  server.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],

          // Scripts Angular
          scriptSrc: ["'self'"],

          // Styles CSS (Angular + CDN fonts/icons + inline pour SSR)
          styleSrc: [
            "'self'",
            "'unsafe-inline'",
            "https://fonts.googleapis.com",
            "https://cdn.linearicons.com",
            "https://cdnjs.cloudflare.com"
          ],

          // Fonts externes
          fontSrc: [
            "'self'",
            "https://fonts.gstatic.com",
            "https://cdn.linearicons.com",
            "https://cdnjs.cloudflare.com"
          ],

          // Images
          imgSrc: ["'self'", "data:", "blob:"],

          // Connexions externes (ex: EmailJS)
          connectSrc: ["'self'", "https://api.emailjs.com"],

         frameSrc: ["'self'", "https://www.google.com"],

          // Sécurité renforcée
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"]
        }
      }
    })
  );

  // 🔹 Ajouter un nonce pour plus de sécurité (optionnel)
  server.use((req, res, next) => {
    res.locals['nonce'] = crypto.randomBytes(16).toString('base64');
    next();
  });

  // 🔹 Angular SSR engine
  server.engine('html', ngExpressEngine({
    bootstrap: AppServerModule,
  }));
  server.set('view engine', 'html');
  server.set('views', distFolder);

  // 🔹 Servir tous les fichiers statiques (JS, CSS, assets)
  server.get('*.*', express.static(distFolder, {
    maxAge: '1y'
  }));

  // 🔹 Toutes les autres routes → rendu Angular SSR
  server.get('*', (req, res) => {
    console.log(`[SSR ${new Date().toISOString()}] Requête reçue : ${req.url}`);

    res.render(indexHtml, {
      req,
      providers: [{ provide: APP_BASE_HREF, useValue: req.baseUrl || '/' }]
    }, (err, html) => {
      if (err) {
        console.error('[SSR] Erreur de rendu :', err);
        res.status(500).send(err.toString());
        return;
      }
      res.send(html);
    });
  });

  return server;
}

// 🔹 Lancer le serveur
const port = process.env['PORT'] || 4000;
app().listen(port, () => {
  console.log(`Serveur SSR actif sur http://localhost:${port}`);
});
