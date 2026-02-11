import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { BadgeCheck, Globe, Zap } from 'lucide-react'

export const Route = createFileRoute('/members')({ component: Members })

function Members() {
  const members = [
    { name: "TechFlow Sys", type: "Tier 1 Partner", location: "Global", impact: "High" },
    { name: "Quantum SaaS", type: "Core Client", location: "Europe", impact: "High" },
    { name: "BlueSky", type: "Advisor", location: "NA", impact: "Med" },
    { name: "Nexus Labs", type: "R&D Hub", location: "Asia", impact: "High" },
  ]

  return (
    <div className="py-12 md:py-20 bg-background text-foreground">
      <div className="container mx-auto px-4">
        {/* Compact Header */}
        <div className="max-w-2xl mb-16 border-l-2 border-primary pl-6">
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-2"
          >
            Network Status
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-5xl font-bold font-heading mb-4 tracking-tighter uppercase leading-none"
          >
            The <span className="text-primary italic underline decoration-1 decoration-primary/30">Node</span> <br />Network
          </motion.h1>
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground leading-relaxed max-w-sm">
            Active verification and partnership status for global entities within the Punno ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {members.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -5 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="group bg-card p-5 rounded-md border border-white/5 flex items-center justify-between hover:bg-primary/5 hover:border-primary/20 transition-all cursor-crosshair"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Globe size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-black font-heading uppercase tracking-tight leading-none mb-1">{member.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black uppercase text-primary/70">{member.type}</span>
                    <span className="w-1 h-1 rounded-full bg-white/10" />
                    <span className="text-[9px] text-muted-foreground font-bold">{member.location}</span>
                  </div>
                </div>
              </div>
              <div className="hidden sm:flex flex-col items-end">
                 <div className="flex items-center gap-1 text-primary">
                    <BadgeCheck size={12} />
                    <span className="text-[10px] font-black uppercase tracking-tight">Verified</span>
                 </div>
                 <div className="flex items-center gap-1 text-[9px] text-muted-foreground mt-1 font-bold">
                    <Zap size={8} className="fill-current text-primary" />
                    <span className="uppercase tracking-tighter">{member.impact} Priority</span>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mini Apply Section */}
        <div className="mt-16 bg-white/3 border border-dashed border-white/10 rounded-lg p-8 text-center flex flex-col items-center">
            <h3 className="font-heading font-black text-xl uppercase tracking-tighter mb-2 italic">Connect to the Mesh</h3>
            <p className="text-[10px] text-muted-foreground max-w-xs mb-6 font-bold uppercase tracking-widest leading-loose">
              Sync institutional resources with our core protocol via authenticated membership.
            </p>
            <a href="#" className="h-9 px-8 rounded-sm bg-background border border-primary/20 flex items-center justify-center text-[10px] font-black uppercase tracking-[0.3em] text-primary hover:bg-primary hover:text-primary-foreground transition-all">
               Initialize Sync
            </a>
        </div>
      </div>
    </div>
  )
}
