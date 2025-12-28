import { getCurrentUser } from '../actions/auth'
import { redirect } from 'next/navigation'
import { Shield, LayoutDashboard, FileCheck, Upload, FileText, Settings, LogOut } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { signOut } from '../actions/auth'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Controls', href: '/controls', icon: FileCheck },
    { name: 'Evidence', href: '/evidence', icon: Upload },
    { name: 'Policies', href: '/policies', icon: FileText },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
          <div className="flex flex-col flex-1 min-h-0">
            <div className="flex items-center h-16 px-6 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-600">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">EVIDENT</span>
              </div>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="px-4 py-3 mb-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
                <p className="text-sm font-medium">{user.full_name}</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">{user.email}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1 capitalize">
                  {user.organizations?.name}
                </p>
              </div>
              <form action={signOut}>
                <Button variant="outline" className="w-full" size="sm">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign out
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:pl-64 flex flex-col flex-1">
          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
