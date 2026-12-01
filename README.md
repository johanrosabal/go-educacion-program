# Educación Abierta CR

Plataforma de repaso para I y II ciclo de Educación General Básica Abierta. La primera materia disponible es Ciencias, basada en la guía y los documentos de la convocatoria 02-2026 incluidos en `resources`. Las demás materias se muestran como próximas, sin contenido todavía.

## Desarrollo

Requiere Node.js 20.9 o posterior.

```bash
npm install
npm run dev
```

Abrí `http://localhost:3000`. Para comprobar la exportación estática:

```bash
npm run build
```

El resultado se genera en `out`. La búsqueda y la práctica funcionan en el navegador; no se guardan respuestas ni se necesita una base de datos.

## Firebase Hosting

El proyecto usa una exportación estática de Next.js y Firebase Hosting convencional, sin Cloud Functions ni App Hosting, compatibles con el plan Spark dentro de sus cuotas gratuitas. Consultá las cuotas vigentes de Firebase; excederlas puede impedir que el sitio siga disponible hasta el siguiente período.

Con Firebase CLI instalado y una cuenta autorizada para el proyecto, iniciá sesión una vez:

```bash
firebase login
```

Después, para generar el build y publicarlo en Firebase Hosting:

```bash
npm run deploy
```

`.firebaserc` apunta a `educacion-abierta-costa-rica`. La configuración web de Firebase proporcionada no es necesaria para servir archivos estáticos; no se inicializan Analytics ni otros servicios. El despliegue no se realiza automáticamente.

Los materiales de repaso son orientativos y corresponden a la convocatoria indicada; consultá al MEP para conocer los programas y requisitos vigentes. Las preguntas de la mini práctica son ejercicios de repaso, no una reproducción de la prueba oficial.
