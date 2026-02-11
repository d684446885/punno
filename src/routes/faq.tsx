import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export const Route = createFileRoute('/faq')({ component: FAQ })

function FAQ() {
  const faqs = [
    {
      q: "Scalability limits?",
      a: "Our architectures are built using micro-services or modular monoliths designed to scale to millions of concurrent sessions with sub-100ms latency."
    },
    {
      q: "Typical dev lifecycle?",
      a: "An initial MVP deployment usually occurs between 6 to 10 weeks depending on complexity. We operate in 2-week active sprints."
    },
    {
      q: "Production support tier?",
      a: "We provide 24/7 proactive monitoring, automated patch management, and immediate incident response for critical systems."
    },
    {
      q: "Legacy tech migration?",
      a: "Our team specializes in zero-downtime migrations from monolith or legacy stacks to modern cloud-native environments."
    },
    {
      q: "Security benchmarks?",
      a: "Every deployment follows strict ISO/IEC 27001 and SOC2 standards, including automated penetration testing and active threat intelligence."
    }
  ]

  return (
    <div className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Compact Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-black uppercase tracking-[0.5em] text-primary mb-4"
          >
            Terminal Help
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-heading mb-4 tracking-tighter uppercase leading-none"
          >
            Logic <span className="text-primary italic">Manifesto</span>
          </motion.h1>
          <p className="text-xs text-muted-foreground uppercase font-black tracking-widest leading-relaxed">System specifications and logistics for working with Punno Node.</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 5 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <AccordionItem value={`item-${idx}`} className="border border-white/5 rounded-md px-5 bg-card/40 data-[state=open]:bg-card transition-all overflow-hidden">
                  <AccordionTrigger className="text-left font-heading font-black text-xs uppercase tracking-wider hover:no-underline hover:text-primary py-5 transition-colors">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[11px] font-medium text-muted-foreground leading-relaxed pb-5 border-t border-white/5 pt-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
        
        {/* Bottom Status */}
        <div className="mt-20 flex flex-col items-center">
             <div className="px-3 py-1 bg-white/5 border border-white/5 rounded text-[9px] font-black uppercase tracking-[0.2em] text-slate-500">
                Documentation Level: L3 Certified
             </div>
        </div>
      </div>
    </div>
  )
}
