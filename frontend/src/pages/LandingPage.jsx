import { motion } from 'framer-motion'
import {
  ArrowRight,
  ShieldAlert,
  Clock,
  Activity,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { THEME } from '../utils/theme.js'

export default function LandingPage() {
  const fadeUp = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-200">
      {/* Navbar Minimal */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-teal-900">
          <div className="h-8 w-8 rounded-lg bg-teal-600 flex items-center justify-center text-white">
            <Activity className="h-5 w-5" />
          </div>
          {THEME.appName}
        </div>
      </nav>

      <main className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pb-32">
        {/* Background Decorative Blob */}
        <div className="absolute top-0 left-1/2 -ml-[30rem] -mt-40 w-[60rem] h-[60rem] rounded-full bg-gradient-to-br from-teal-100/50 to-emerald-100/20 blur-3xl -z-10" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            
            {/* Left Hero Text */}
            <motion.div 
              initial="initial"
              animate="animate"
              transition={{ staggerChildren: 0.1 }}
              className="lg:col-span-6 text-center lg:text-left pt-10 lg:pt-0"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-800 mb-6 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                </span>
                Live Simulation Engine
              </motion.div>
              
              <motion.h1 variants={fadeUp} className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl xl:text-7xl leading-[1.1]">
                Next-Generation <br/>
                <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
                  Patient Routing
                </span>
              </motion.h1>
              
              <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-slate-600 sm:max-w-xl mx-auto lg:mx-0">
                An intelligent clinical operations platform designed to balance immediate emergency response with fair routine wait times. Experience OS-inspired MLFQ scheduling built for modern healthcare.
              </motion.p>
              
              <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-teal-600/20 transition-all hover:-translate-y-1 hover:bg-teal-700"
                >
                  Launch Workspace <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white border-2 border-slate-200 px-8 py-4 text-base font-bold text-slate-700 transition-all hover:bg-slate-50 hover:border-slate-300"
                >
                  View Architecture
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Hero Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mt-16 lg:mt-0 lg:col-span-6 relative hidden md:block"
            >
              <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
                <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-teal-200 to-emerald-100 opacity-60 blur-2xl" />
                <img
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2670&auto=format&fit=crop"
                  alt="Modern Hospital Reception"
                  className="relative w-full rounded-[2.5rem] shadow-2xl border-4 border-white object-cover aspect-[4/3] rotate-1 hover:rotate-0 transition-transform duration-500"
                />
                
                {/* Floating UI Element */}
                <div className="absolute -bottom-8 -left-8 rounded-2xl bg-white p-5 shadow-2xl border border-slate-100 hover:-translate-y-2 transition-transform cursor-default">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                      <ShieldAlert className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Emergency Case</p>
                      <p className="text-xs text-slate-500">Auto-escalated securely</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Sensible Motive/Features Section */}
      <section className="bg-white py-20 lg:py-32 relative border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Systematic Triage & Queueing</h2>
            <p className="mt-4 text-lg text-slate-600">
              Our core motive is eliminating waiting room bottlenecks. We bring the rigorous efficiency of multi-level feedback queues from computer science directly to patient flow management.
            </p>
          </div>
          
          <div className="grid gap-10 md:grid-cols-3 px-4">
            {[
              {
                icon: ShieldAlert,
                cardBg: 'bg-gradient-to-br from-rose-50 via-pink-50 to-white border-rose-100 shadow-[0_20px_60px_-20px_rgba(244,63,94,0.28)]',
                glow: 'bg-rose-200/40',
                iconWrap: 'bg-gradient-to-br from-rose-100 to-pink-100 text-rose-600 shadow-[0_10px_30px_-10px_rgba(244,63,94,0.45)]',
                title: 'Emergency Override',
                desc: 'Life-threatening cases bypass all routine queues for absolute immediate clinician attention.',
                titleClass: 'text-rose-900',
                descClass: 'text-rose-800/75',
                badge: 'Critical Pathway',
                badgeClass: 'bg-rose-100 text-rose-700 border-rose-200',
                translate: 'md:-translate-y-2',
              },
              {
                icon: Clock,
                cardBg: 'bg-gradient-to-br from-emerald-50 via-teal-50 to-white border-emerald-100 shadow-[0_20px_60px_-20px_rgba(16,185,129,0.28)]',
                glow: 'bg-emerald-200/40',
                iconWrap: 'bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700 shadow-[0_10px_30px_-10px_rgba(16,185,129,0.45)]',
                title: 'Fairness via Aging',
                desc: 'Routine patients automatically climb priority ladders the longer they wait, preventing care starvation.',
                titleClass: 'text-emerald-950',
                descClass: 'text-emerald-900/70',
                badge: 'Balanced Scheduling',
                badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
                translate: 'md:translate-y-6',
              },
              {
                icon: Activity,
                cardBg: 'bg-gradient-to-br from-sky-50 via-blue-50 to-white border-sky-100 shadow-[0_20px_60px_-20px_rgba(59,130,246,0.28)]',
                glow: 'bg-sky-200/40',
                iconWrap: 'bg-gradient-to-br from-sky-100 to-indigo-100 text-sky-700 shadow-[0_10px_30px_-10px_rgba(59,130,246,0.45)]',
                title: 'Live Operational Telemetry',
                desc: 'Monitor clinic volume, average turn-around times, and doctor utilization in a unified dashboard.',
                titleClass: 'text-slate-900',
                descClass: 'text-slate-700/80',
                badge: 'Real-Time Visibility',
                badgeClass: 'bg-sky-100 text-sky-700 border-sky-200',
                translate: 'md:translate-y-12',
              }
            ].map((f) => (
              <div
                key={f.title}
                className={`group relative overflow-hidden rounded-[2.75rem] border p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:scale-[1.025] ${f.cardBg} ${f.translate}`}
              >
                {/* soft glow */}
                <div className={`absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl ${f.glow}`}></div>
                <div className="absolute inset-0 bg-white/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

                <div className="relative z-10">
                  <div className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-[1.35rem] ${f.iconWrap}`}>
                    <f.icon className="h-8 w-8" />
                  </div>

                  <div className={`mb-5 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${f.badgeClass}`}>
                    {f.badge}
                  </div>

                  <h3 className={`text-[1.95rem] leading-tight font-bold tracking-tight ${f.titleClass}`}>
                    {f.title}
                  </h3>

                  <p className={`mt-5 text-[1.05rem] leading-8 font-medium ${f.descClass}`}>
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}