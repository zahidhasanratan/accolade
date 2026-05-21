import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { fetchHomeFooter, fetchMenus } from "@/lib/api";

export const metadata = {
  title: "Accolade Certifications",
  description:
    "Accredited certification, training, and inspection partner focused on quality, compliance, and growth.",
  icons: {
    icon: "/favicon.png",
  },
};

export default async function RootLayout({ children }) {
  const [footer, menus] = await Promise.all([fetchHomeFooter(), fetchMenus()]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-white text-slate-900">
        <AuthProvider>
          <Header menus={menus} />
          <div className="flex-grow">{children}</div>
          <Footer data={footer} />
        </AuthProvider>
      </body>
    </html>
  );
}
