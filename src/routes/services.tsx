import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Code2, Smartphone, Cloud, BarChart3, Fingerprint, Layers } from 'lucide-react'

export const Route = createFileRoute('/services')({ component: Services })

function Services() {
  const services = [
    {
      title: "Core_Synthesis",
      icon: <Code2 size={20} />,
      desc: "Full-cycle digital development from ideation to launch. We use React, Node.js, and Python.",
      features: ["Enterprise Dashboard", "Workflow Automation", "E-commerce Engines"]
    },
    {
      title: "Living_Mobile",
      icon: <Smartphone size={20} />,
      desc: "Modern mobile experiences using React Native and Flutter for iOS and Android.",
      features: ["User-centric UI/UX", "Offline Capabilities", "Smooth Performance"]
    },
    {
      title: "Onyx_Cloud",
      icon: <Cloud size={20} />,
      desc: "Scaling your infrastructure with automated deployment and modern cloud services.",
      features: ["AWS/GCP/Azure Management", "Docker & Kubernetes", "CI/CD Pipelines"]
    },
    {
      title: "Data_Harvest",
      icon: <BarChart3 size={20} />,
      desc: "Turn your raw data into actionable insights with our business intelligence solutions.",
      features: ["Predictive Modeling", "Real-time Dashboards", "Big Data Processing"]
    },
    {
      title: "Shield_Layer",
      icon: <Fingerprint size={20} />,
      desc: "Protecting your digital assets with advanced threat detection and encryption.",
      features: ["Compliance Audits", "Penetration Testing", "Active Monitoring"]
    },
    {
      title: "UIX_Organic",
      icon: <Layers size={20} />,
      desc: "Creating intuitive designs that drive conversion and delight your users.",
      features: ["Interaction Design", "Prototyping", "Design Systems"]
    }
  ]

  return (
    <div className="py-12 md:py-24 bg-background text-foreground">
      <div className="container mx-auto px-4">
        {/* Compact Page Header - Green */}
        <div className="max-w-2xl mb-16 border-l-2 border-primary pl-6">
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-2"
          >
            Growth_Modules
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-bold font-heading mb-4 uppercase tracking-tighter italic neon-text"
          >
            Evolutionary <span className="text-foreground not-italic shadow-none">Systems</span>
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, x: -10 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.1 }}
             className="text-sm text-muted-foreground leading-relaxed max-w-lg font-bold uppercase tracking-widest opacity-70"
          >
            We build the technical infrastructure that enables rapid adaptation and survival in high-frequency markets.
          </motion.p>
        </div>

        {/* Compact Services Grid - Green */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-card/40 p-8 rounded border border-primary/10 hover:border-primary/40 transition-all group overflow-hidden relative"
            >
              <div className="w-12 h-12 bg-primary/5 rounded border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all shadow-[0_0_15px_rgba(137,243,54,0.1)] group-hover:shadow-[0_0_20px_rgba(137,243,54,0.4)]">
                {service.icon}
              </div>
              <h3 className="text-xl font-black font-heading mb-3 uppercase tracking-tight group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-xs text-muted-foreground mb-8 leading-relaxed font-bold uppercase tracking-widest opacity-60">
                {service.desc}
              </p>
              <div className="space-y-3">
                {service.features.map((f, i) => (
                  <div key={i} className="flex items-center text-[9px] font-black uppercase tracking-widest text-primary/50 group-hover:text-primary/80 transition-colors">
                    <span className="w-1 h-1 rounded-full bg-primary mr-3 shadow-[0_0_5px_#89F336]" />
                    {f}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
