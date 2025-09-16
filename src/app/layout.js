import "./globals.css";

export const metadata = {
  title: "flexpage",
  description: "frontend e-commerce for flexbuy",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
