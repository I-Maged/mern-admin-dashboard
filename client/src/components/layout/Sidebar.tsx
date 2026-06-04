import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, FileText, Shield, X } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, permission: null },
  { to: '/users', label: 'Users', icon: Users, permission: 'manage_users' },
  {
    to: '/content',
    label: 'Content',
    icon: FileText,
    permission: 'manage_content',
  },
  { to: '/roles', label: 'Roles', icon: Shield, permission: 'manage_roles' },
]

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { user } = useAuth()

  const visibleItems = navItems.filter(
    (item) =>
      !item.permission || user?.role?.permissions?.includes(item.permission),
  )

  return (
    <>
      {open && (
        <div
          className='fixed inset-0 z-40 bg-black/50 lg:hidden'
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-0 left-0 z-50 flex h-full w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-200 dark:border-gray-800 dark:bg-gray-950 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className='flex h-16 items-center justify-between border-b border-gray-200 px-6 dark:border-gray-800'>
          <span className='text-xl font-bold text-primary-600'>
            Admin Dashboard
          </span>
          <button
            onClick={onClose}
            className='rounded-lg p-1 text-gray-400 hover:text-gray-600 lg:hidden'
          >
            <X size={20} />
          </button>
        </div>
        <nav className='flex-1 space-y-1 p-4'>
          {visibleItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
                }`
              }
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className='border-t border-gray-200 p-4 dark:border-gray-800'>
          <p className='text-xs text-gray-500 dark:text-gray-400'>
            Signed in as{' '}
            <span className='font-medium text-gray-700 dark:text-gray-300'>
              {user?.name}
            </span>
          </p>
        </div>
      </aside>
    </>
  )
}
