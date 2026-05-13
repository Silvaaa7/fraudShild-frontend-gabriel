import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import {
  LayoutDashboard,
  Search,
  Gamepad2,
  History,
  ShieldCheck,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  Menu,
  X
} from 'lucide-react'

const navItems = [
  { path: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/app/analise', icon: Search, label: 'Analise' },
  { path: '/app/simulador', icon: Gamepad2, label: 'Simulador' },
  { path: '/app/historico', icon: History, label: 'Historico' },
  { path: '/app/admin', icon: ShieldCheck, label: 'Administracao' },
  { path: '/app/usuarios', icon: Users, label: 'Usuarios' },
  { path: '/app/configuracoes', icon: Settings, label: 'Configuracoes' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout, darkMode, toggleDarkMode } = useApp()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <>
      <button
        className="fixed top-4 left-4 z-[60] md:hidden bg-slate-900 text-white p-2 rounded-xl"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen
          bg-slate-900 text-white
          border-r border-slate-800
          flex flex-col
          transition-all duration-300
          ${collapsed ? 'w-20' : 'w-72'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <div className="flex items-center gap-3 overflow-hidden">
            <ShieldCheck size={28} className="text-cyan-400 min-w-fit" />
            {!collapsed && <span className="font-bold text-lg truncate">FraudShield</span>}
          </div>

          <button
            className="hidden md:flex items-center justify-center p-2 rounded-lg hover:bg-slate-800"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {!collapsed && user && (
          <div className="p-4 flex items-center gap-3 border-b border-slate-800">
            <div className="w-11 h-11 rounded-full bg-cyan-500 flex items-center justify-center font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="font-medium truncate">{user.name}</p>
              <p className="text-sm text-slate-400 truncate">{user.email}</p>
            </div>
          </div>
        )}

        <nav className="flex-1 p-3 space-y-2 overflow-y-auto">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3
                rounded-xl px-3 py-3
                transition-all
                ${isActive ? 'bg-cyan-500 text-white' : 'hover:bg-slate-800'}
              `}
            >
              <item.icon size={20} className="min-w-fit" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-2">
          <button
            className="w-full flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-slate-800"
            onClick={toggleDarkMode}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            {!collapsed && <span>{darkMode ? 'Modo Claro' : 'Modo Escuro'}</span>}
          </button>

          <button
            className="w-full flex items-center gap-3 rounded-xl px-3 py-3 text-red-400 hover:bg-red-500/10"
            onClick={handleLogout}
          >
            <LogOut size={20} />
            {!collapsed && <span>Sair</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
