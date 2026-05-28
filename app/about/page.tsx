import Image from 'next/image';
import { Code2, MapPin, GraduationCap, Briefcase, Award } from 'lucide-react';
import PageTransition from '@/components/PageTransition';

export default function AboutPage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        
        {/* Section 1: Bio & Photo */}
        <section className="max-w-5xl mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="relative w-64 h-80 flex-shrink-0">
              <Image 
                src="/organteng.png" 
                alt="Zikri Rausyan" 
                fill 
                className="object-cover rounded-2xl shadow-2xl transition-all duration-500"
              />
            </div>
            <div className="space-y-6">
              <h1 className="text-4xl font-extrabold tracking-tight">
                Building Solutions through <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Data & Code.</span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/60">
                I am an Information Systems student at UPN Veteran Yogyakarta who thrives at the intersection of logic and creativity. My technical journey spans from designing intuitive UI/UX prototypes in Figma, to developing robust full-stack applications, and leveraging machine learning for spatial data analysis. For me, code is more than just syntax—it is a tool to craft elegant, user-centric solutions for real-world challenges.
              </p>
              <div className="flex items-center gap-2 text-slate-500 font-medium">
                <MapPin size={18} className="text-blue-500" />
                <span>Yogyakarta, Indonesia</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Education, Skills & Experience */}
        <section className="bg-white/80 backdrop-blur-lg border-t border-slate-200/50 py-20">
          <div className="max-w-5xl mx-auto px-6">
            
            <div className="grid md:grid-cols-2 gap-16">
              {/* Kolom Kiri: Education & Experience */}
              <div className="space-y-16">
                
                {/* Education Timeline */}
                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <GraduationCap className="text-blue-600" size={28} />
                    <h2 className="text-2xl font-bold">Education</h2>
                  </div>
                  <div className="border-l-2 border-blue-100 pl-6 space-y-8">
                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Information Systems</h3>
                      <p className="text-blue-600 font-medium">UPN Veteran Yogyakarta</p>
                      <p className="text-slate-500 text-sm italic">2024 - Present</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-slate-300 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">High School</h3>
                      <p className="text-blue-600 font-medium">SMAN 8 Kota Bekasi</p>
                      <p className="text-slate-500 text-sm italic">2021 - 2024</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-slate-300 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Junior High School</h3>
                      <p className="text-blue-600 font-medium">SMPN 41 Kota Bekasi</p>
                      <p className="text-slate-500 text-sm italic">2018 - 2021</p>
                    </div>
                  </div>
                </div>

                {/* Experience Timeline (Diurutkan dari Terbaru ke Terlama) */}
                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <Briefcase className="text-blue-600" size={28} />
                    <h2 className="text-2xl font-bold">Experience & Activities</h2>
                  </div>
                  <div className="border-l-2 border-blue-100 pl-6 space-y-8">

                     <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">IBM SkillsBuild University Education - IT</h3>
                      <p className="text-blue-600 font-medium">IBMN Skillsbulid & Hacktiv8 Indo</p>
                      <p className="text-slate-500 text-sm italic">Recent</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Event Online Quality Assurance - “Website Pemerintah Sering Error? Inilah Akibat 
                          Launching Tanpa Testing!”</h3>
                      <p className="text-blue-600 font-medium">Dibimbing</p>
                      <p className="text-slate-500 text-sm italic">Recent</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Event Online Quality Assurance - “Website Pemerintah Sering Error? Inilah Akibat 
                          Launching Tanpa Testing!”</h3>
                      <p className="text-blue-600 font-medium">Dibimbing</p>
                      <p className="text-slate-500 text-sm italic">Recent</p>
                    </div>

                     <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg"> Event UI/UX “Desainmu Bisa 'Ngomong'? Strategi UI/UX & Motion Biar Kamu Makin High
                        Value!”</h3>
                      <p className="text-blue-600 font-medium">Dibimbing</p>
                      <p className="text-slate-500 text-sm italic">Recent</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg"> Webinar “Belajar Membuat AI Assistant dengan N8N”</h3>
                      <p className="text-blue-600 font-medium">ID-Networkers</p>
                      <p className="text-slate-500 text-sm italic">Recent</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">EVENT DSML “Data Science Bonus AI Machine Learning: Trik Klasifikasi Data & GitHub 
                          Biar Value Kariermu Mahal!”</h3>
                      <p className="text-blue-600 font-medium">Dibimbing</p>
                      <p className="text-slate-500 text-sm italic">Recent</p>
                    </div>

                    
                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Public Relations Coordinator Meeting of IS Student Association</h3>
                      <p className="text-blue-600 font-medium">UPN Veteran Yogyakarta Student Association</p>
                      <p className="text-slate-500 text-sm italic">Recent</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-slate-300 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Advocacy Staff</h3>
                      <p className="text-blue-600 font-medium">UPN Veteran Yogyakarta Student Association</p>
                      <p className="text-slate-500 text-sm italic">2025 - 2026</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-slate-300 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Chairperson of IS Study Program Discussion</h3>
                      <p className="text-blue-600 font-medium">UPN Veteran Yogyakarta Student Association</p>
                      <p className="text-slate-500 text-sm italic">2025</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-slate-300 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Chairperson of Informatics Department Discussion</h3>
                      <p className="text-blue-600 font-medium">UPN Veteran Yogyakarta Student Association</p>
                      <p className="text-slate-500 text-sm italic">2025</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-slate-300 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Facilitator for Campus Life Introduction</h3>
                      <p className="text-blue-600 font-medium">IS Study Program, UPN Veteran Yogyakarta</p>
                      <p className="text-slate-500 text-sm italic">2025</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-slate-300 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Event Division Staff of Freshman Event (EKSPLORA-SI)</h3>
                      <p className="text-blue-600 font-medium">Information Systems, UPN Veteran Yogyakarta</p>
                      <p className="text-slate-500 text-sm italic">2024</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-4 h-4 bg-slate-300 rounded-full border-4 border-white"></div>
                      <h3 className="font-bold text-lg">Vice President of English Club</h3>
                      <p className="text-blue-600 font-medium">SMAN 8 Bekasi</p>
                      <p className="text-slate-500 text-sm italic">2022 - 2023</p>
                    </div>

                  </div>
                </div>

              </div>

              {/* Kolom Kanan: Skills */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <Code2 className="text-blue-600" size={28} />
                  <h2 className="text-2xl font-bold">Technical Skills</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {['Next.js', 'React', 'TypeScript', 'Supabase', 'C++', 'Tailwind CSS', 'QGIS', 'Machine Learning', 'Figma', 'Canva'].map((skill) => (
                    <div key={skill} className="bg-white p-3 rounded-lg border border-slate-200 text-slate-700 font-medium text-sm text-center shadow-sm hover:border-blue-300 hover:text-blue-600 transition-colors">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Section 3: Certifications */}
        <section className="py-20 max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <Award className="text-blue-600" size={32} />
            <h2 className="text-3xl font-bold">Licenses & Certifications</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/20 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="relative w-full h-48 mb-4 bg-slate-100 rounded-xl overflow-hidden border border-slate-100">
                <Image src="/BUILDAI.png" alt="Certificate 1" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 line-clamp-2">Intelligent by Design: Build an AI Agent</h3>
              <p className="text-blue-600 text-sm font-medium mt-1">[IBM SkillsBuild]</p>
              <p className="text-slate-500 text-sm mt-2">Issued: 13 May 2026</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/20 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="relative w-full h-48 mb-4 bg-slate-100 rounded-xl overflow-hidden border border-slate-100">
                <Image src="/LLM.png" alt="Certificate 1" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 line-clamp-2">Introduction to Large Language Models</h3>
              <p className="text-blue-600 text-sm font-medium mt-1">[IBM SkillsBuild]</p>
              <p className="text-slate-500 text-sm mt-2">Issued: 12 May 2026</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/20 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="relative w-full h-48 mb-4 bg-slate-100 rounded-xl overflow-hidden border border-slate-100">
                <Image src="/dscert.png" alt="Certificate 1" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 line-clamp-2">EVENT DSML “Data Science Bonus AI Machine Learning: Trik Klasifikasi Data & GitHub 
                    Biar Value Kariermu Mahal!”</h3>
              <p className="text-blue-600 text-sm font-medium mt-1">[DiBimbing]</p>
              <p className="text-slate-500 text-sm mt-2">Issued: 17 Apr 2026</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/20 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="relative w-full h-48 mb-4 bg-slate-100 rounded-xl overflow-hidden border border-slate-100">
                <Image src="/efset.png" alt="Certificate 1" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 line-clamp-2">English Score Certificate</h3>
              <p className="text-blue-600 text-sm font-medium mt-1">[EF SET]</p>
              <p className="text-slate-500 text-sm mt-2">Issued: 19 Apr 2026</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/20 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="relative w-full h-48 mb-4 bg-slate-100 rounded-xl overflow-hidden border border-slate-100">
                <Image src="/ai.png" alt="Certificate 2" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 line-clamp-2"> Webinar “Belajar Membuat AI Assistant dengan N8N”</h3>
              <p className="text-blue-600 text-sm font-medium mt-1"> ID-Networkers </p>
              <p className="text-slate-500 text-sm mt-2">Issued: 23 Apr 2026</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/20 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="relative w-full h-48 mb-4 bg-slate-100 rounded-xl overflow-hidden border border-slate-100">
                <Image src="/uiux.png" alt="Certificate 2" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 line-clamp-2"> Event UI/UX “Desainmu Bisa 'Ngomong'? Strategi UI/UX & Motion Biar Kamu Makin High
                  Value!”</h3>
              <p className="text-blue-600 text-sm font-medium mt-1"> DiBimbing </p>
              <p className="text-slate-500 text-sm mt-2">Issued: 30 Apr 2026</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/20 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="relative w-full h-48 mb-4 bg-slate-100 rounded-xl overflow-hidden border border-slate-100">
                <Image src="/qa.png" alt="Certificate 2" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 line-clamp-2"> Event Online Quality Assurance - “Website Pemerintah Sering Error? Inilah Akibat 
                  Launching Tanpa Testing!”</h3>
              <p className="text-blue-600 text-sm font-medium mt-1"> DiBimbing </p>
              <p className="text-slate-500 text-sm mt-2">Issued: 29 Apr 2026</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/20 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="relative w-full h-48 mb-4 bg-slate-100 rounded-xl overflow-hidden border border-slate-100">
                <Image src="/fasil.png" alt="Certificate 2" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 line-clamp-2"> PKKBN - SI 2025 </h3>
              <p className="text-blue-600 text-sm font-medium mt-1"> UPN Veteran Yogyakarta Student Association </p>
              <p className="text-slate-500 text-sm mt-2">Issued: 13 Aug 2025</p>
            </div>

          </div>
        </section>

      </main>
    </PageTransition>
  );
}