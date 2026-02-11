import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Link } from '@tanstack/react-router'
import { 
  Cloud, 
  Smartphone, 
  Code2, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Globe2,
  Laptop,
  Cpu
} from 'lucide-react'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  }

  const item = {
    hidden: { y: 10, opacity: 0 },
    show: { y: 0, opacity: 1 }
  }

  return (
    <div className="flex flex-col bg-background text-foreground selection:bg-primary/30">
      {/* Neon Hero - Compact */}
      <section className="relative py-16 md:py-28 overflow-hidden border-b border-primary/10">
        {/* Animated Grid Background - Adaptive to primary color via opacity */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(137,243,54,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(137,243,54,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded border border-primary/30 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-8 shadow-[0_0_15px_rgba(137,243,54,0.1)]"
            >
              <Zap size={10} className="fill-current animate-pulse" />
              <span>Bio_Infrastructure_Functional</span>
            </motion.div>
            
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-black font-heading mb-6 tracking-tighter leading-none neon-text italic uppercase"
            >
              System <br /> <span className="text-foreground not-italic">Organic</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-bold uppercase tracking-widest"
            >
              Accelerate your digital evolution with high-efficiency logic and sustainable scaling. Precision // Purity // Power.
            </motion.p>
            
            <motion.div 
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Link to="/services">
                <Button size="lg" className="rounded px-8 h-12 font-black uppercase tracking-[0.2em] bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(137,243,54,0.3)]">
                  Evolve
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="rounded px-8 h-12 font-black uppercase tracking-[0.2em] border-primary/20 hover:bg-primary/5 text-primary">
                  Bios_Console
                </Button>
              </Link>
            </motion.div>
        </div>
      </section>

      {/* Services Grid - Neon Green */}
      <section className="compact-section border-b border-primary/10 bg-primary/[0.01]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="border-l-2 border-primary pl-6">
              <h2 className="text-3xl font-black font-heading uppercase tracking-tighter italic neon-text">Logic_Seeds</h2>
              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.4em] mt-1">Growth vectors active</p>
            </div>
          </div>
          
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 compact-grid"
          >
            {[
              { 
                icon: <Code2 className="h-6 w-6 text-primary" />, 
                title: "Core_Synthesis", 
                desc: "Full-stack integration built for natural growth and modular scale." 
              },
              { 
                icon: <Smartphone className="h-6 w-6 text-primary" />, 
                title: "Living_Mobile", 
                desc: "Responsive mobile ecosystems that adapt to your user's environment." 
              },
              { 
                icon: <Cloud className="h-6 w-6 text-primary" />, 
                title: "Onyx_Cloud", 
                desc: "Immutable infrastructure designed for continuous uptime and protection." 
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                variants={item}
                className="bg-card/40 p-8 rounded border border-primary/10 hover:border-primary/50 transition-all group overflow-hidden relative shadow-[0_0_20px_rgba(137,243,54,0.02)]"
              >
                <div className="absolute top-0 right-0 p-2 opacity-5 scale-150 rotate-12">{service.icon}</div>
                <div className="mb-6 p-2 rounded bg-primary/5 w-fit group-hover:bg-primary/20 transition-colors border border-primary/20">
                  {service.icon}
                </div>
                <h3 className="text-xl font-black font-heading mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6 font-bold uppercase tracking-widest opacity-60">
                  {service.desc}
                </p>
                <Button variant="link" className="p-0 h-auto text-[10px] font-black uppercase text-primary tracking-[0.3em] opacity-50 group-hover:opacity-100 transition-opacity">
                  Open_Module // 0{idx+1}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Feature Split - Green Orbit */}
      <section className="compact-section relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
             <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
             >
                <h2 className="text-4xl md:text-6xl font-black font-heading leading-none uppercase tracking-tighter">Pure <br /><span className="text-primary italic">Execution</span></h2>
                <div className="space-y-4">
                    {[
                        { icon: <ShieldCheck size={20} />, title: "Integrity", desc: "Digital assets secured by high-priority encryption protocols." },
                        { icon: <Globe2 size={20} />, title: "Global_Mesh", desc: "Redundant node networking for zero-failure delivery." }
                    ].map((f, i) => (
                        <div key={i} className="p-5 bg-card border border-primary/10 rounded group hover:bg-primary/5 transition-all">
                            <div className="flex gap-4 items-start">
                                <div className="p-2.5 bg-primary/10 rounded border border-primary/20 text-primary shadow-[0_0_10px_rgba(137,243,54,0.2)]">
                                    {f.icon}
                                </div>
                                <div>
                                    <h4 className="font-black text-xs uppercase tracking-widest text-primary mb-1">{f.title}</h4>
                                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{f.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
             </motion.div>
             <div className="relative group">
                <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full group-hover:bg-primary/20 transition-all duration-700" />
                <div className="relative z-10 aspect-square rounded-full border-2 border-primary/20 bg-card/40 backdrop-blur-3xl flex items-center justify-center p-12 overflow-hidden">
                    <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0deg,rgba(137,243,54,0.1)_180deg,transparent_360deg)] animate-spin" />
                    <div className="relative z-10 flex flex-col items-center">
                        <Cpu className="w-32 h-32 text-primary animate-pulse" />
                        <div className="mt-8 text-[11px] font-black uppercase tracking-[0.5em] text-primary/80 neon-text">Core_Nucleus</div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Bottom Uplink CTA */}
      <section className="py-12 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0,transparent_100%)]" />
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black font-heading text-primary-foreground uppercase italic tracking-tighter">Sync Environment?</h2>
            <p className="text-[10px] font-bold text-primary-foreground/70 uppercase tracking-[0.3em] mt-1">Ready for high-frequency connection</p>
          </div>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="rounded px-12 h-14 font-black uppercase tracking-[0.3em] text-xs shadow-2xl bg-foreground text-background hover:bg-white transition-all transform hover:-translate-y-1">
              Connect_Live
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
