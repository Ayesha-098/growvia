import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import '@/app/styles/style.css';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Growvia",
  description: "Full-stack web development and conversion content writing under one roof.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
