import { Link } from '@tanstack/react-router'
import { Laptop, Github, Twitter, Linkedin, Terminal, Sprout } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-background pt-16 pb-8 relative overflow-hidden">
      {/* Background Glow - Green */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="bg-primary p-1.5 rounded shadow-[0_0_10px_rgba(137,243,54,0.4)] transition-transform group-hover:rotate-12">
                <Sprout className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-xl font-black font-heading tracking-tighter uppercase italic neon-text">Punno_Bios</span>
            </Link>
            <p className="text-[10px] uppercase font-black text-muted-foreground leading-relaxed tracking-[0.2em] opacity-60">
              Adapting digital intelligence // High-efficiency bio-inspired infrastructure for sovereign industrial growth.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-black text-[11px] uppercase tracking-[0.4em] text-primary mb-6 italic">Directories</h4>
            <ul className="space-y-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary transition-all flex items-center gap-2 group"><span className="w-1 h-1 bg-primary/20 group-hover:bg-primary transition-colors" /> Evolution_Plan</Link></li>
              <li><Link to="/team" className="hover:text-primary transition-all flex items-center gap-2 group"><span className="w-1 h-1 bg-primary/20 group-hover:bg-primary transition-colors" /> Bio_Agents</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-all flex items-center gap-2 group"><span className="w-1 h-1 bg-primary/20 group-hover:bg-primary transition-colors" /> Signal_Uplink</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-black text-[11px] uppercase tracking-[0.4em] text-primary mb-6 italic">Clusters</h4>
            <ul className="space-y-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              <li className="flex items-center gap-2"><span className="w-1 h-1 bg-primary/20" /> Grid_Propagate</li>
              <li className="flex items-center gap-2"><span className="w-1 h-1 bg-primary/20" /> MESH_Organic</li>
              <li className="flex items-center gap-2"><span className="w-1 h-1 bg-primary/20" /> Synthesis_Hub</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-black text-[11px] uppercase tracking-[0.4em] text-primary mb-6 italic">Uplink_State</h4>
            <div className="flex gap-3">
              {[
                { icon: <Github size={16} />, label: "GitHub" },
                { icon: <Twitter size={16} />, label: "Twitter" },
                { icon: <Linkedin size={16} />, label: "LinkedIn" }
              ].map((s, i) => (
                <a key={i} href="#" className="p-2.5 rounded border border-primary/10 bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_15px_rgba(137,243,54,0.4)] transition-all">
                  {s.icon}
                </a>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-[9px] font-black uppercase text-primary/40 tracking-[0.3em]">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span>Steady_Growth_Signal_Detected</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground/30">
          <div>© {new Date().getFullYear()} Punno_Enterprises // Verified BIOS_NODE</div>
          <div className="flex gap-6 italic">
             <span>Security_Tier: Organic_Sync</span>
             <span>Region: US_GREEN_ZONE</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
