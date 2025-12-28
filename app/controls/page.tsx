import { getControlsByCategory } from '../actions/controls'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Circle, AlertCircle, FileWarning, Loader2 } from 'lucide-react'
import Link from 'next/link'

const statusConfig = {
  pass: { label: 'Pass', icon: CheckCircle2, className: 'bg-green-50 text-green-700 border-green-200' },
  in_progress: { label: 'In Progress', icon: Loader2, className: 'bg-blue-50 text-blue-700 border-blue-200' },
  fail: { label: 'Fail', icon: AlertCircle, className: 'bg-red-50 text-red-700 border-red-200' },
  needs_evidence: { label: 'Needs Evidence', icon: FileWarning, className: 'bg-amber-50 text-amber-700 border-amber-200' },
  not_started: { label: 'Not Started', icon: Circle, className: 'bg-neutral-50 text-neutral-600 border-neutral-200' },
}

export default async function ControlsPage() {
  const controlsByCategory = await getControlsByCategory()
  const categories = Object.keys(controlsByCategory)

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">SOC 2 Controls</h1>
        <p className="text-neutral-600 dark:text-neutral-400 mt-2">
          Manage and track your compliance controls
        </p>
      </div>

      {categories.length === 0 && (
        <Card>
          <CardContent className="py-12">
            <p className="text-center text-neutral-500">
              No controls found. Please contact support.
            </p>
          </CardContent>
        </Card>
      )}

      {categories.map((category) => {
        const controls = controlsByCategory[category]
        const passedCount = controls.filter((c) => c.status === 'pass').length

        return (
          <Card key={category}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{category}</CardTitle>
                  <CardDescription>
                    {passedCount} of {controls.length} controls passed
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-sm">
                  {Math.round((passedCount / controls.length) * 100)}% complete
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {controls.map((control) => {
                  const status = statusConfig[control.status as keyof typeof statusConfig]
                  const StatusIcon = status.icon

                  return (
                    <Link
                      key={control.id}
                      href={`/controls/${control.id}`}
                      className="block p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-mono text-sm font-semibold text-blue-600">
                              {control.code}
                            </span>
                            <Badge className={`${status.className} flex items-center gap-1`}>
                              <StatusIcon className="w-3 h-3" />
                              {status.label}
                            </Badge>
                          </div>
                          <h3 className="font-medium mb-1">{control.name}</h3>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
                            {control.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
