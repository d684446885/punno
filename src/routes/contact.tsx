import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export const Route = createFileRoute('/contact')({ component: Contact })

function Contact() {
  return (
    <div className="py-12 md:py-20 bg-background text-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Info Side - Compact */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest mb-6"
                >
                    Project Intake
                </motion.div>
                <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tighter uppercase leading-none">Ready for <br />the <span className="text-primary italic">Next Layer</span>?</h1>
                <p className="text-sm text-muted-foreground mb-4 max-w-sm font-medium leading-relaxed">
                Connect with our deployment team to discuss architecture, timeline, and execution strategy.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <Mail size={16} />, title: "Digital", info: "nodes@punno.com" },
                { icon: <Phone size={16} />, title: "Secure", info: "+1 (555) 012-349" },
                { icon: <MapPin size={16} />, title: "Hub", info: "Tech Valley, CA" }
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-card rounded-md border border-white/5 flex gap-4 items-center group cursor-pointer hover:border-primary/40 transition-all">
                  <div className={`w-8 h-8 rounded flex items-center justify-center bg-primary/10 text-primary transition-transform group-hover:scale-110`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[9px] uppercase tracking-widest opacity-40">{item.title}</h4>
                    <p className="font-bold text-[11px] tracking-tight">{item.info}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="pt-2">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Availability: High-Priority Sprints Open</span>
                </div>
            </div>
          </motion.div>

          {/* Form Side - Compact */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card p-6 md:p-10 rounded-lg border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-3xl -z-10" />
            
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="first-name" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">Name</Label>
                  <Input id="first-name" placeholder="John" className="bg-background border-white/5 focus-visible:ring-primary h-10 rounded-md text-xs font-bold" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="org" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">Organization</Label>
                  <Input id="org" placeholder="Acme Inc." className="bg-background border-white/5 focus-visible:ring-primary h-10 rounded-md text-xs font-bold" />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">Email</Label>
                <Input id="email" type="email" placeholder="dev@acme.com" className="bg-background border-white/5 focus-visible:ring-primary h-10 rounded-md text-xs font-bold" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">Specifications</Label>
                <textarea 
                  id="message"
                  className="w-full min-h-[120px] rounded-md border border-white/5 bg-background px-4 py-3 text-xs font-bold ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Outline project scope..."
                />
              </div>

              <Button size="lg" className="w-full rounded-md h-12 text-[11px] font-black uppercase tracking-[0.2em] bg-primary hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                Send Request
                <MessageCircle className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  )
}
