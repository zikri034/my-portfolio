import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Portofolio - Zikri Rausyan',
  description: 'Portofolio Digital Zikri Rausyan',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} text-slate-900 relative min-h-screen`}>
        
        {/* --- ANIMATED BACKGROUND START --- */}
        <div className="fixed inset-0 -z-10 h-full w-full bg-slate-50 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]">
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-0 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-indigo-500 opacity-10 blur-[120px] animate-pulse delay-700"></div>
        </div>
        {/* --- ANIMATED BACKGROUND END --- */}

        {/* --- FLOATING PILL NAVBAR START --- */}
        <div className="fixed top-6 inset-x-0 z-50 flex justify-center px-4">
          <nav className="flex items-center justify-between px-8 py-4 bg-white/60 backdrop-blur-xl border border-white/50 shadow-2xl shadow-blue-500/10 rounded-full w-full max-w-3xl transition-all duration-300">
            
            {/* Logo Text dengan Efek Gradasi */}
            <Link href="/" className="text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-80 transition-opacity">
              Zikri.
            </Link>

            {/* Menu Links */}
            <div className="flex gap-8 text-sm font-bold text-slate-600">
              <Link href="/about" className="hover:text-blue-600 transition-colors">About</Link>
              <Link href="/projects" className="hover:text-blue-600 transition-colors">Projects</Link>
              <Link href="/contact" className="hover:text-blue-600 transition-colors">Contact</Link>
            </div>
          </nav>
        </div>
        {/* --- FLOATING PILL NAVBAR END --- */}

        {/* Wrapper untuk konten agar tidak tertutup navbar yang melayang (padding-top) */}
        <div className="pt-32 pb-10">
          {children} 
        </div>
        
      </body>
    </html>
  );
}