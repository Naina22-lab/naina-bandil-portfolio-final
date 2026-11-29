import "./globals.css";

export const metadata = {
  title: "Naina Bandil — Software Engineer",
  description: "Portfolio of Naina Bandil — Software Engineer building thoughtful web experiences and practical AI-powered products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}