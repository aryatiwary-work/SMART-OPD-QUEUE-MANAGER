import { Activity, Layers3, Cpu, UserRound, ArrowRightLeft, ShieldCheck, Scale, FileHeart } from 'lucide-react'
import PageContainer from '../components/common/PageContainer.jsx'

function MappingCard({ osIcon: OsIcon, osTitle, hcIcon: HcIcon, hcTitle }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
      <div className="absolute inset-y-0 left-0 w-1.5 bg-emerald-400 rounded-l-3xl"></div>

      <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
            <OsIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
              Operating Systems
            </p>
            <p className="text-lg font-semibold text-slate-800">
              {osTitle}
            </p>
          </div>
        </div>

        <div className="hidden md:flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <ArrowRightLeft className="h-4 w-4" />
        </div>

        <div className="flex flex-1 items-center justify-end gap-4 text-right">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-600">
              Healthcare
            </p>
            <p className="text-lg font-semibold text-slate-800">
              {hcTitle}
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <HcIcon className="h-5 w-5" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AboutProjectPage() {
  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      {/* Top Academic Section */}
      <div className="relative overflow-hidden rounded-b-[3rem] bg-gradient-to-b from-emerald-50 via-white to-slate-50 py-16 sm:py-20 border-b border-emerald-100">
        <div className="absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-200/30 blur-3xl"></div>
        <div className="absolute top-10 right-20 h-32 w-32 rounded-full bg-teal-100/40 blur-3xl"></div>
        <div className="absolute bottom-0 left-10 h-28 w-28 rounded-full bg-green-100/40 blur-2xl"></div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur-sm">
            <Activity className="h-4 w-4" />
            Academic & Technical Brief
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-5xl leading-tight">
            Operating Systems Concepts <br className="hidden sm:block" />
            Applied to Smart OPD Flow
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            This page explains how classical Operating Systems scheduling ideas such as
            queue prioritization, dispatching, and aging are adapted into a practical
            hospital OPD workflow to improve fairness, responsiveness, and patient handling.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Mapping Section */}
        <div className="mb-14">
          <div className="mb-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
              Core Concept Mapping
            </h2>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
              The project translates key OS scheduling principles into understandable
              healthcare operations using a simulation-based queue management model.
            </p>
          </div>

          <div className="grid gap-5">
            <MappingCard 
              osIcon={Cpu}
              osTitle="CPU & Service Time"
              hcIcon={UserRound}
              hcTitle="Doctor & Consult Duration"
            />

            <MappingCard 
              osIcon={Layers3}
              osTitle="Processes in Queues"
              hcIcon={FileHeart}
              hcTitle="Patients in Triage"
            />

            <MappingCard 
              osIcon={ShieldCheck}
              osTitle="Preemption & Priorities"
              hcIcon={Activity}
              hcTitle="Emergency Escalation"
            />

            <MappingCard 
              osIcon={Scale}
              osTitle="Aging to Prevent Starvation"
              hcIcon={UserRound}
              hcTitle="Fairness for Routine Cases"
            />
          </div>
        </div>

        {/* Massive Dual Image & Conclusion Section */}
        <div className="grid lg:grid-cols-12 gap-12 items-center bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 mb-16">
          <div className="lg:col-span-5 grid gap-6">
            <div className="w-full relative rounded-3xl overflow-hidden shadow-lg h-64 group">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Server Operations" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <p className="absolute bottom-6 left-6 text-xl font-bold text-white flex items-center gap-2">
                <Layers3 className="h-5 w-5 text-indigo-400" /> OS Logic
              </p>
            </div>
            <div className="w-full relative rounded-3xl overflow-hidden shadow-lg h-64 group">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2653&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Hospital Reception" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <p className="absolute bottom-6 left-6 text-xl font-bold text-white flex items-center gap-2">
                <FileHeart className="h-5 w-5 text-teal-400" /> Clinical Reality
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 px-4">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-8 pb-4 border-b-2 border-slate-100 flex items-center gap-4">
              <span className="bg-gradient-to-r from-teal-500 to-emerald-400 text-transparent bg-clip-text">✅ Final Project Conclusion</span>
            </h2>
            
            <div className="prose prose-lg text-slate-600 prose-p:leading-relaxed">
              <p>
                Our project, <strong>Smart OPD Queue Manager</strong>, successfully demonstrates how core concepts from Operating Systems can be meaningfully applied to a real-world healthcare environment. We adapted the idea of <strong>Multi-Level Feedback Queue (MLFQ)</strong> scheduling to manage patient flow in an OPD, where patients act as processes and doctors act as CPU resources. 
              </p>
              <br/>
              <p>
                By categorizing patients into Emergency, Priority, and Routine queues, we ensured that critical cases receive immediate attention while still maintaining fairness. The concept of <strong>aging</strong>, a classic OS technique to prevent starvation, was implemented to dynamically promote long-waiting routine patients into higher priority queues—ensuring no patient is indefinitely delayed. Additionally, CPU scheduling analogies such as dispatching, service time (consult duration), and response time were mapped directly to clinical operations, allowing us to simulate realistic hospital workflows.
              </p>
              <br/>
              <p>
                This project highlights the importance of theoretical OS concepts beyond computing—they provide powerful frameworks for solving complex real-world problems like resource allocation, fairness, and efficiency. By translating these principles into a healthcare context, we not only improved system responsiveness and patient handling but also created an intuitive and scalable model for clinical queue management. Overall, this project shows how foundational OS algorithms, when applied thoughtfully, can significantly enhance decision-making and operational efficiency in domains like hospital management.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}