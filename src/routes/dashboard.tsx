import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  Settings, 
  Bell, 
  Search,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Activity,
  CreditCard,
  DollarSign,
  ChevronRight,
  Cpu
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayout,
})

function DashboardLayout() {
  return (
    <div className="flex h-screen bg-background text-foreground font-dashboard selection:bg-primary/30">
      {/* Neon Sidebar */}
      <aside className="w-16 md:w-52 border-r border-primary/10 bg-card/30 backdrop-blur-3xl flex flex-col transition-all duration-300">
        <div className="h-14 border-b border-primary/10 flex items-center px-4 md:px-5">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground flex-shrink-0 shadow-[0_0_15px_rgba(137,243,54,0.4)]">
            <Cpu size={18} />
          </div>
          <span className="font-black text-[11px] tracking-widest truncate ml-3 hidden md:block uppercase italic text-primary">Bios_Pulse</span>
        </div>
        
        <nav className="flex-1 p-2 md:p-3 space-y-1">
          {[
            { icon: <LayoutDashboard size={16} />, label: "Grid_View", active: true },
            { icon: <Activity size={16} />, label: "Pulse_Live" },
            { icon: <Users size={16} />, label: "Agents" },
            { icon: <ShoppingBag size={16} />, label: "Clusters" },
            { icon: <CreditCard size={16} />, label: "Ledger" },
            { icon: <Settings size={16} />, label: "System_Cfg" },
          ].map((item, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded transition-all duration-200 group ${
                item.active 
                  ? "bg-primary/10 text-primary border border-primary/30 shadow-[0_0_10px_rgba(137,243,54,0.1)]" 
                  : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
              }`}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              <span className="text-[10px] font-black uppercase tracking-widest truncate hidden md:block">{item.label}</span>
              {item.active && <div className="ml-auto w-1 h-3 bg-primary rounded-full hidden md:block shadow-[0_0_8px_rgba(137,243,54,0.8)]" />}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-primary/10">
           <div className="hidden md:block p-3 bg-primary/5 rounded border border-primary/20">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                 <span className="text-[9px] font-black uppercase text-primary tracking-widest">Bios_Uplink</span>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(137,243,54,0.03),transparent_40%)]">
        {/* Neon Header */}
        <header className="h-14 border-b border-primary/10 bg-card/20 backdrop-blur flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-xs w-full hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/40" size={14} />
              <Input 
                placeholder="Query bio-context..." 
                className="pl-9 bg-primary/5 border-primary/10 focus-visible:ring-primary h-8 text-[10px] font-bold uppercase tracking-widest" 
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="h-8 w-8 flex items-center justify-center rounded bg-primary/5 border border-primary/20 text-primary hover:bg-primary/10 transition-all relative">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_rgba(137,243,54,0.8)]" />
            </button>
            <div className="h-8 w-8 rounded bg-primary/20 border border-primary/40 p-0.5 shadow-[0_0_10px_rgba(137,243,54,0.2)]">
                 <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="Admin" className="w-full h-full object-cover rounded-sm grayscale group-hover:grayscale-0" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-transparent">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-xl md:text-2xl font-black font-heading uppercase tracking-tighter neon-text italic">Bios_Interface</h1>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em] mt-1">Status: Stable // All Nodes Connected</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest border-primary/20 bg-primary/5 hover:bg-primary/10 text-primary">Export_Bios</Button>
              <Button size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest bg-primary hover:bg-primary/90 shadow-[0_0_15px_rgba(137,243,54,0.3)]">Push_Update</Button>
            </div>
          </div>

          {/* Neon Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { title: "Network Yield", value: "$45.2K", trend: "+20%", icon: <DollarSign size={16} />, up: true },
              { title: "Active Cells", value: "2,350", trend: "+180", icon: <Activity size={16} />, up: true },
              { title: "Peak Energy", value: "12,234", trend: "-4%", icon: <CreditCard size={16} />, up: false },
              { title: "Bios_Sync", value: "12ms", trend: "-2ms", icon: <TrendingUp size={16} />, up: true },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="bg-card/40 border-primary/10 shadow-none hover:border-primary/30 transition-all flex flex-col justify-center overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
                  <CardContent className="p-4 py-3 flex items-center justify-between">
                    <div>
                        <p className="text-[9px] font-black uppercase text-muted-foreground tracking-[0.2em] mb-1">{stat.title}</p>
                        <div className="text-xl font-black font-heading text-foreground tracking-tight leading-none group-hover:text-primary transition-colors">{stat.value}</div>
                        <div className={`text-[9px] mt-2 flex items-center gap-1 font-black ${stat.up ? "text-primary/70" : "text-rose-500/70"}`}>
                        {stat.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                        {stat.trend} // HEALTHY
                        </div>
                    </div>
                    <div className="w-9 h-9 bg-primary/5 rounded border border-primary/10 flex items-center justify-center text-primary/60 group-hover:text-primary group-hover:border-primary/40 transition-all">
                        {stat.icon}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* Visual Pulse Chart */}
            <Card className="lg:col-span-3 bg-card/20 border-primary/10 shadow-none text-primary">
              <CardHeader className="py-3 px-5 border-b border-primary/10">
                <CardTitle className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Molecular_Growth_Scan</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="h-[180px] w-full flex items-end gap-1 p-2 bg-primary/5 rounded border border-primary/10 overflow-hidden relative">
                   <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_95%,rgba(137,243,54,0.05)_95%)] bg-[length:20px_100%] pointer-events-none" />
                   {[40, 70, 45, 90, 65, 80, 50, 85, 60, 95, 75, 80, 55, 65, 40, 75, 90, 80].map((h, i) => (
                     <div key={i} className="flex-1 bg-primary/10 group relative rounded-sm transition-all hover:bg-primary/40" style={{ height: `${h}%` }}>
                        <div className="absolute inset-x-0 bottom-0 bg-primary shadow-[0_0_10px_#89F336]" style={{ height: '2px' }}></div>
                     </div>
                   ))}
                </div>
                <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
                    {['X-Leaf', 'X-Root', 'X-Stem', 'X-Petal'].map((tag, i) => (
                       <div key={i} className="flex items-center gap-2 px-2 py-1 bg-primary/5 border border-primary/10 rounded">
                           <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                           <span className="text-[9px] font-black uppercase text-muted-foreground tracking-tight">{tag}</span>
                       </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Sync Feed */}
            <Card className="lg:col-span-2 bg-card/20 border-primary/10 shadow-none">
              <CardHeader className="py-3 px-5 border-b border-primary/10">
                <CardTitle className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Evolutionary_Logs</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-primary/5">
                  {[
                    { target: "CORE_HUB", op: "GENERATE", t: "0.2ms", status: "STABLE" },
                    { target: "CELL_NODE_04", op: "REPLICATE", t: "1.5ms", status: "BUSY" },
                    { target: "AUTH_LINK", op: "VERIFY", t: "0.1ms", status: "STABLE" },
                    { target: "BIO_CACHE", op: "REFRESH", t: "0.8ms", status: "IDLE" },
                    { target: "GEO_UPLINK", op: "SYNC", t: "22ms", status: "LATENT" },
                    { target: "D_BASE_SYNC", op: "BACKUP", t: "12ms", status: "STABLE" },
                  ].map((f, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3.5 hover:bg-primary/5 transition-all group cursor-crosshair">
                      <div className="flex items-center gap-3">
                        <div className={`w-0.5 h-5 ${f.status === 'LATENT' ? 'bg-rose-500 shadow-[0_0_5px_red]' : 'bg-primary shadow-[0_0_5px_#89F336]'} group-hover:h-7 transition-all`} />
                        <div>
                          <p className="text-[10px] font-black text-foreground tracking-tight leading-none group-hover:text-primary transition-colors underline decoration-primary/10 underline-offset-4">{f.target}</p>
                          <p className="text-[8px] text-muted-foreground font-black mt-1.5 tracking-widest uppercase italic">{f.op} // {f.t}</p>
                        </div>
                      </div>
                      <div className={`text-[8px] font-black px-1.5 py-0.5 rounded border border-primary/10 ${f.status === 'LATENT' ? 'text-rose-500' : 'text-primary'}`}>
                         {f.status}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2.5">
                    <Button variant="ghost" className="w-full text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground hover:text-primary h-7">VIEW_FULL_MANIFEST</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
