import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Smart Home System',
  description: 'Professional Smart Home Automation',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        {/* Navbar */}
        <nav className="p-6 bg-white shadow-sm flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-700">Smart Home System</h1>
          <div className="space-x-6 text-sm font-medium">
            <a href="/" className="hover:text-blue-600">Home</a>
            <a href="/services" className="hover:text-blue-600">Services</a>
            <a href="/products" className="hover:text-blue-600">Products</a>
            <a href="/contact" className="bg-blue-600 text-white px-4 py-2 rounded-lg">Contact</a>
          </div>
        </nav>

        {/* Contenu dynamique */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="p-8 bg-gray-900 text-white text-center mt-10">
          <p>© 2026 Smart Home System - All Rights Reserved</p>
        </footer>
      </body>
    </html>
  );
}