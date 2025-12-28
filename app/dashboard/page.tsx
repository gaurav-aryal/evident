import { getComplianceStats, getControls } from '../actions/controls'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CheckCircle2, Circle, AlertCircle, FileWarning, Loader2 } from 'lucide-react'
import Link from 'next/link'

const statusConfig = {
  pass: { label: 'Pass', icon: CheckCircle2, className: 'text-green-600' },
  in_progress: { label: 'In Progress', icon: Loader2, className: 'text-blue-600' },
  fail: { label: 'Fail', icon: AlertCircle, className: 'text-red-600' },
  needs_evidence: { label: 'Needs Evidence', icon: FileWarning, className: 'text-amber-600' },
  not_started: { label: 'Not Started', icon: Circle, className: 'text-neutral-400' },
}

export default async function DashboardPage() {
  const stats = await getComplianceStats()
  const controls = await getControls()

  if (!stats) {
    return (
      <div className="p-8">
        <p>Unable to load compliance data</p>
      </div>
    )
  }

  const recentControls = controls.slice(0, 10)

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Compliance Dashboard</h1>
        <p className="text-neutral-600 dark:text-neutral-400 mt-2">
          Track your SOC 2 compliance progress
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Compliance Rate</CardDescription>
            <CardTitle className="text-3xl">{stats.compliance_percentage}%</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={stats.compliance_percentage} className="h-2" />
            <p className="text-xs text-neutral-500 mt-2">
              {stats.passed_controls} of {stats.total_controls} controls passed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Passed Controls</CardDescription>
            <CardTitle className="text-3xl text-green-600">{stats.passed_controls}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <p className="text-xs text-neutral-500">Ready for audit</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>In Progress</CardDescription>
            <CardTitle className="text-3xl text-blue-600">{stats.in_progress_controls}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-blue-600" />
              <p className="text-xs text-neutral-500">Being worked on</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Needs Attention</CardDescription>
            <CardTitle className="text-3xl text-amber-600">
              {stats.needs_evidence_controls + stats.failed_controls}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <p className="text-xs text-neutral-500">Requires action</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Controls</CardTitle>
          <CardDescription>
            Your most recent SOC 2 controls
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Control Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Evidence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentControls.map((control) => {
                const status = statusConfig[control.status as keyof typeof statusConfig]
                const StatusIcon = status.icon

                return (
                  <TableRow key={control.id}>
                    <TableCell className="font-medium">
                      <Link
                        href={`/controls/${control.id}`}
                        className="hover:text-blue-600 transition-colors"
                      >
                        {control.code}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-md">
                        <Link
                          href={`/controls/${control.id}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {control.name}
                        </Link>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-neutral-600 dark:text-neutral-400">
                        {control.category}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="flex items-center gap-1 w-fit">
                        <StatusIcon className={`w-3 h-3 ${status.className}`} />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="text-sm text-neutral-600 dark:text-neutral-400">
                        {control.evidence_count} file{control.evidence_count !== 1 ? 's' : ''}
                      </span>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>

          {recentControls.length === 0 && (
            <div className="text-center py-12">
              <p className="text-neutral-500">No controls found</p>
            </div>
          )}

          {controls.length > 10 && (
            <div className="mt-4 text-center">
              <Link
                href="/controls"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View all {controls.length} controls →
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
