"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import PageTransition from '@/components/PageTransition';
import { ExternalLink, GitBranch, Terminal, ZoomIn, X } from 'lucide-react';

type Project = {
  id: string;
  title: string;
  description: string;
  image_url: string;
  tech_stack: string[];
  github_url?: string;
  demo_url?: string;
};

const fallbackProjects: Project[] = [
  {
    id: '1',
    title: 'PlayZone Rental Management System',
    description: 'A modern, full-stack rental management platform tailored for gaming console services. Features seamless database integration, dynamic routing, and a highly responsive user interface designed for both admins and customers.',
    tech_stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    image_url: '/pess.png', 
    github_url: 'https://github.com/zikri034/playzone-rental',
    demo_url: 'https://playzone-rental.vercel.app/'
  },
  {
    id: '3',
    title: 'Tetris Game Clone',
    description: 'A classic Tetris game recreation built from scratch. Implements core gameplay mechanics including complex block rotation algorithms, strict collision detection, and a persistent high-score tracking system.',
    tech_stack: ['C++', 'Raylib', 'Game Dev'],
    image_url: '/tetris.png', 
    github_url: 'https://github.com/zikri034/tetris-cpp-raylib.git'
  }
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  
  // State untuk mengontrol gambar mana yang sedang diperbesar (View Full)
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (data && data.length > 0) {
        setProjects(data);
      } else {
        setProjects(fallbackProjects);
      }
      setLoading(false);
    }

    fetchProjects();
  }, []);

  return (
    <PageTransition>
      <main className="min-h-screen py-20 px-6 max-w-6xl mx-auto">
        
        <div className="mb-20 text-center space-y-4">
          <h1 className="text-5xl font-black tracking-tight text-slate-900">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Projects.</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A collection of my recent technical endeavors, ranging from full-stack web applications and spatial data analysis to low-level game development.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="space-y-32">
            {projects.map((project) => (
              <div key={project.id} className="flex flex-col lg:flex-row gap-12 items-center group">
                
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-bold border border-blue-100">
                    <Terminal size={14} />
                    <span>Project Showcase</span>
                  </div>
                  
                  <h2 className="text-3xl font-extrabold text-slate-900">
                    {project.title}
                  </h2>
                  
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech_stack?.map((tech, index) => (
                      <span key={index} className="px-4 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg border border-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-6">
                    {project.demo_url && (
                      <a href={project.demo_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
                        <ExternalLink size={18} /> Live Demo
                      </a>
                    )}
                    {project.github_url && (
                      <a href={project.github_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 border border-slate-200 font-medium rounded-xl hover:bg-slate-50 transition-all">
                        <GitBranch size={18} /> Source Code
                      </a>
                    )}
                  </div>
                </div>

                {/* Bagian Kanan: Gambar Proyek (Sudah Diperbaiki) */}
                <div className="w-full lg:w-1/2">
                  <div 
                    onClick={() => setSelectedImage(project.image_url || '/placeholder-project.jpg')}
                    className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-200 group-hover:-translate-y-2 transition-transform duration-500 bg-white cursor-zoom-in flex items-center justify-center p-2"
                  >
                    <img 
                      src={project.image_url || '/placeholder-project.jpg'} 
                      alt={project.title}
                      // object-contain mencegah pemangkasan gambar
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-700 rounded-xl"
                    />
                    
                    {/* Efek Hover: Ikon Zoom */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
                       <div className="opacity-0 group-hover:opacity-100 bg-white/90 text-blue-600 p-4 rounded-full shadow-2xl transition-all transform scale-75 group-hover:scale-100">
                         <ZoomIn size={24} />
                       </div>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
        
        {/* MODAL VIEW FULL IMAGE */}
        {selectedImage && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 backdrop-blur-sm p-4 sm:p-10 cursor-zoom-out transition-opacity"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-6xl w-full h-full flex items-center justify-center animate-in fade-in zoom-in duration-300">
              <img 
                src={selectedImage} 
                alt="Full View" 
                className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
              />
              <button 
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X size={24} />
              </button>
            </div>
          </div>
        )}

      </main>
    </PageTransition>
  );
}