import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin } from 'lucide-react'

export const Route = createFileRoute('/team')({ component: Team })

function Team() {
  const team = [
    { 
      name: "Alex Punno", 
      role: "Lead Architect", 
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      bio: "15+ years in high-performance digital architecture."
    },
    { 
      name: "Sarah Chen", 
      role: "Product Design", 
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      bio: "Focusing on intuitive, low-latency user experiences."
    },
    { 
      name: "David Miller", 
      role: "Cloud Ops", 
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      bio: "Expert in distributed systems and secure workloads."
    },
    { 
      name: "Elena Rodriguez", 
      role: "Mobile Lead", 
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      bio: "Native mobile performance and cross-platform sync."
    }
  ]

  return (
    <div className="py-12 md:py-20 bg-background text-foreground">
      <div className="container mx-auto px-4">
        {/* Compact Header */}
        <div className="max-w-xl mb-16 border-b border-white/5 pb-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-3 text-center md:text-left mx-auto"
          >
            Engineering Corps
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-heading mb-4 tracking-tighter uppercase text-center md:text-left leading-none"
          >
            Meet the <span className="text-primary italic">Engineers</span>
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-sm text-muted-foreground text-center md:text-left font-medium"
          >
            A collective of designers and technologists dedicated to your technical growth.
          </motion.p>
        </div>

        {/* Compact Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group bg-card border border-white/5 p-4 rounded-md hover:border-primary/40 transition-all"
            >
              <div className="relative aspect-square rounded-sm overflow-hidden mb-5 bg-muted border border-white/5">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-x-2 bottom-2 flex justify-center gap-2 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                  <a href="#" className="p-1.5 rounded bg-black/80 backdrop-blur border border-white/10 text-white hover:text-primary transition-colors">
                    <Twitter size={14} />
                  </a>
                  <a href="#" className="p-1.5 rounded bg-black/80 backdrop-blur border border-white/10 text-white hover:text-primary transition-colors">
                    <Linkedin size={14} />
                  </a>
                </div>
              </div>
              <h3 className="text-base font-bold font-heading mb-1 uppercase tracking-tight">{member.name}</h3>
              <p className="text-primary text-[10px] font-black uppercase tracking-widest mb-3 italic">{member.role}</p>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 font-medium">{member.bio}</p>
            </motion.div>
          ))}
        </div>

        {/* Compact Join CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-8 rounded-lg bg-card border border-white/5 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5">
             <Laptop size={120} />
          </div>
          <h2 className="text-2xl font-bold font-heading mb-4 uppercase tracking-tighter">Accelerate Your Career</h2>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-8 font-medium">
            Join a fast-moving engineering team building the high-frequency systems of tomorrow.
          </p>
          <a href="#" className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-[10px] font-black uppercase tracking-widest text-primary-foreground shadow-lg transition-colors hover:bg-primary/90">
             Open Positions
          </a>
        </motion.div>
      </div>
    </div>
  )
}
