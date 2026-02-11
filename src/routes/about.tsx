import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Target, Lightbulb, Users2, Trophy } from 'lucide-react'

export const Route = createFileRoute('/about')({ component: About })

function About() {
  return (
    <div className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Compact Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square md:aspect-video lg:aspect-square rounded-lg bg-card border border-white/5 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="text-center p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-md">
                 <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-2 text-center mx-auto">Founded 2020</h2>
                 <p className="font-heading font-black text-4xl text-white tracking-tighter italic">PUNNO.ENT</p>
               </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Evolution</h2>
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 tracking-tighter uppercase leading-none">Engineering <br />the <span className="text-primary italic">Future</span>.</h1>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed font-medium">
              <p>
                Punno Enterprises was built on the core principle that digital systems should be uncompromising in performance and security.
              </p>
              <p>
                From a deep-tech lab to a global solutions provider, we have consistently pushed the boundaries of what is possible in software architecture and cloud computing.
              </p>
            </div>
            <div className="pt-4 flex gap-8">
                <div>
                    <div className="text-2xl font-black font-heading text-white tracking-tighter">150+</div>
                    <div className="text-[9px] font-black uppercase text-primary tracking-widest">Deployments</div>
                </div>
                <div>
                    <div className="text-2xl font-black font-heading text-white tracking-tighter">99.9%</div>
                    <div className="text-[9px] font-black uppercase text-primary tracking-widest">Uptime Avg</div>
                </div>
            </div>
          </motion.div>
        </div>

        {/* Compact Values Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-2xl font-bold font-heading uppercase tracking-tighter text-primary">Core Principles</h2>
            <p className="text-xs text-muted-foreground mt-1 uppercase font-bold tracking-widest">The engine behind our execution.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: <Target className="text-primary" size={20} />, title: "Precision", desc: "Detail-oriented execution at scale." },
              { icon: <Lightbulb className="text-primary" size={20} />, title: "Innovation", desc: "Finding the path of least resistance." },
              { icon: <Users2 className="text-primary" size={20} />, title: "Unity", desc: "Success through shared objectives." },
              { icon: <Trophy className="text-primary" size={20} />, title: "Impact", desc: "Results that redefine industries." },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card p-6 rounded-md border border-white/5 hover:border-primary/20 transition-all"
              >
                <div className="w-10 h-10 bg-white/5 rounded flex items-center justify-center mb-4 border border-white/5">
                  {value.icon}
                </div>
                <h3 className="text-base font-bold font-heading mb-2 uppercase tracking-tight">{value.title}</h3>
                <p className="text-[11px] text-muted-foreground leading-relaxed font-medium">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
