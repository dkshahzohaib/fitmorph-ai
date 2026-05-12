import { Link, useLocation } from 'react-router-dom'
import { Dumbbell, Utensils, MessageCircle, BarChart2, LayoutDashboard } from 'lucide-react'

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { to: '/workout', icon: Dumbbell, label: 'Workout' },
  { to: '/nutrition', icon: Utensils, label: 'Nutrition' },
  { to: '/progress', icon: BarChart2, label: 'Progress' },
  { to: '/coach', icon: MessageCircle, label: 'Coach' },
]

export default function NavBar() {
  const { pathname } = useLocation()

  return (
    <nav className="glass fixed bottom-0 left-0 right-0 flex justify-around items-center py-3 px-2 z-50"
      style={{ borderBottom: 'none', borderLeft: 'none', borderRight: 'none' }}>
      {links.map(({ to, icon: Icon, label }) => {
        const active = pathname === to
        return (
          <Link key={to} to={to}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              color: active ? '#a855f7' : '#64748b', textDecoration: 'none',
              fontSize: 11, fontWeight: 600, transition: 'color 0.2s', padding: '4px 12px' }}>
            <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
