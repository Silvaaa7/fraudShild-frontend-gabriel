import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Chatbot from './Chatbot'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex overflow-x-hidden">
      <Sidebar />

      <main className="flex-1 w-full min-w-0 p-4 sm:p-6 lg:p-8 md:ml-20 lg:ml-72 transition-all duration-300">
        <div className="w-full max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      <Chatbot />
    </div>
  )
}
