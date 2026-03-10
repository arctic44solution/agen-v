import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arctic44 Digital – Empowering Brands in the Digital Era",
  description: "Smart strategies, creative design, and cutting-edge technology to take your business further.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
