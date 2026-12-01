import './globals.css';

export const metadata = {
  title: 'Ciencias | Educación Abierta CR',
  description: 'Una guía clara para preparar la prueba de Ciencias de I y II ciclo de Educación General Básica Abierta.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
