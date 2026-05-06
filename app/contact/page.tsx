"use client";

import { useState } from 'react';
import { Mail, Globe, Briefcase, Send, CheckCircle } from 'lucide-react';
import PageTransition from '@/components/PageTransition';

export default function ContactPage() {
  // State untuk melacak status pengiriman
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Fungsi untuk menangani pengiriman form
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // MASUKKAN URL FORMSPREE KAMU DI BAWAH INI
      const response = await fetch("https://formspree.io/f/mrejkdko", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        form.reset(); // Kosongkan form setelah berhasil
        // Kembalikan status ke normal setelah 3 detik
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <PageTransition>
      <main className="min-h-screen">
        <section className="max-w-5xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-16">
            
            {/* Kolom Kiri: Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-5xl font-extrabold mb-4 text-slate-900">
                  Let's <span className="text-blue-600">Work Together.</span>
                </h1>
                <p className="text-lg text-slate-600">
                  Have an interesting project or just want to chat about Web Dev, AI, and GIS? I'm always open to discussing new opportunities.
                </p>
              </div>
              
              <div className="space-y-4 pt-4">
                <a href="mailto:zikrirausyan@gmail.com" className="flex items-center gap-4 text-slate-700 hover:text-blue-600 transition-colors group">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                  </div>
                  <span className="font-medium text-lg">zikrirausyan@gmail.com</span>
                </a>
                
                <a href="https://www.linkedin.com/in/muhammad-zikri-rausyan-hermawan-2ba902335/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-slate-700 hover:text-blue-600 transition-colors group">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                    <Briefcase size={20} />
                  </div>
                  <span className="font-medium text-lg">Connect on LinkedIn</span>
                </a>
                
                <a href="https://github.com/zikri034" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-slate-700 hover:text-blue-600 transition-colors group">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                    <Globe size={20} />
                  </div>
                  <span className="font-medium text-lg">github.com/zikri034</span>
                </a>
              </div>
            </div>

            {/* Kolom Kanan: Form */}
            <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 relative">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  {/* Tambahkan atribut name="..." agar Formspree bisa membaca datanya */}
                  <input type="text" name="name" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  {/* Tambahkan atribut name="..." */}
                  <input type="email" name="email" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                  {/* Tambahkan atribut name="..." */}
                  <textarea name="message" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all h-32" placeholder="Tell me about your idea or project..."></textarea>
                </div>
                
                {/* Tombol dengan logika status (Loading, Sukses, Normal) */}
                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2 group shadow-lg shadow-blue-600/20 disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  {status !== 'submitting' && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </button>

                {/* Notifikasi Error jika gagal */}
                {status === 'error' && (
                  <p className="text-red-500 text-sm text-center font-medium mt-4">Oops! Something went wrong. Please try again.</p>
                )}
              </form>

              {/* Overlay Sukses saat pesan terkirim */}
              {status === 'success' && (
                <div className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center z-10 animate-in fade-in duration-300">
                  <CheckCircle size={60} className="text-green-500 mb-4" />
                  <h3 className="text-2xl font-bold text-slate-900">Message Sent!</h3>
                  <p className="text-slate-600 mt-2">I will get back to you soon.</p>
                </div>
              )}
            </div>

          </div>
        </section>
      </main>
    </PageTransition>   
  );
}