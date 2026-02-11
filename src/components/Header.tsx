import { Link, useNavigate } from '@tanstack/react-router'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Laptop } from 'lucide-react'

export default function Header() {
  const { data: session } = authClient.useSession()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await authClient.signOut()
    navigate({ to: '/login' })
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/services', label: 'Services' },
    { to: '/about', label: 'About' },
    { to: '/team', label: 'Team' },
    { to: '/members', label: 'Members' },
    { to: '/faq', label: 'FAQ' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/90 backdrop-blur-xl"
    >
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1 rounded-md shadow-[0_0_10px_rgba(137,243,54,0.5)]">
            <Laptop className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold font-heading hidden sm:inline-block tracking-tighter uppercase italic text-primary">Punno ENT</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.to} 
              to={link.to} 
              className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-all [&.active]:text-primary [&.active]:shadow-[0_0_8px_rgba(137,243,54,0.3)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {session ? (
            <div className="flex items-center gap-3">
              <span className="hidden lg:inline-block text-[10px] font-black uppercase text-primary/70">SYNCED: {session.user.name.split(' ')[0]}</span>
              <Button variant="ghost" size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest hover:text-primary" onClick={handleLogout}>
                Disconnect
              </Button>
            </div>
          ) : (
            <Link to="/login">
              <Button size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest px-6 rounded-sm shadow-[0_0_15px_rgba(137,243,54,0.25)] border border-primary/50">
                Authorize
              </Button>
            </Link>
          )}
        </div>
      </div>
    </motion.header>
  )
}
