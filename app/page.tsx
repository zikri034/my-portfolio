import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageTransition from '@/components/PageTransition'; // Import komponen animasinya

export default function Home() {
  return (
    // Bungkus seluruh isi <main> dengan <PageTransition>
    <PageTransition>
      <main className="min-h-screen">
        <section className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center gap-12">
          {/* ... SISA KODE HERO SECTION SAMA SEPERTI SEBELUMNYA ... */}
          <div className="flex-1 space-y-6">
            <h1 className="text-5xl font-extrabold leading-tight">
              Hi, I'm <span className="text-blue-600">Zikri Rausyan.</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Bridging the gap between data and design. I am a versatile tech enthusiast specializing in Full-Stack Web Development, Machine Learning, and interactive Figma prototyping to craft intelligent and user-centric digital experiences.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/projects" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2">
                See My Projects <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="bg-white border border-slate-300 text-slate-700 px-6 py-3 rounded-lg font-medium hover:bg-slate-50 transition">
                Contact Me
              </Link>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center">
            <div className="relative w-72 h-72">
              <Image 
                src="/profile.jpeg" 
                alt="Foto Zikri" 
                fill 
                className="object-cover rounded-full border-8 border-white shadow-xl"
              />
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}