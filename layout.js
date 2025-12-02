export const metadata = {
  title: "Prueba Vercel",
  description: "Proyecto simple para probar deploy"
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
