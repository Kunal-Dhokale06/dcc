import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ToastProvider } from '@/components/ui/Toast';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';

export const metadata: Metadata = {
  title: "Dhage's Chemistry Classes | 11th, 12th Science, NEET & JEE Coaching",
  description: "Dhage's Chemistry Classes is the leading educational brand for Class 11, Class 12, NEET, and JEE Chemistry preparation. Build solid foundations with Pune's top faculty, Prof. Dhage.",
  keywords: "Chemistry classes, Class 11 chemistry, Class 12 chemistry, NEET chemistry, JEE chemistry, organic chemistry coaching, inorganic chemistry, physical chemistry, Pune chemistry tutor",
  openGraph: {
    title: "Dhage's Chemistry Classes | Pune's Premier Chemistry Coaching",
    description: "Achieve academic excellence in Chemistry for HSC Boards, CBSE, NEET, and IIT-JEE under the mentorship of Prof. Dhage.",
    type: "website",
    locale: "en_IN",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-white text-slate-900 dark:bg-navy-950 dark:text-navy-100 font-sans">
        <ThemeProvider>
          <ToastProvider>
            <Navbar />
            <main className="flex-1 flex flex-col w-full">
              {children}
            </main>
            <Footer />
            <FloatingWhatsApp />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
