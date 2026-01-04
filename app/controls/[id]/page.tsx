import { getControlById, updateControlStatus } from '@/app/actions/controls'
import { getEvidenceByControlId } from '@/app/actions/evidence'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowLeft, Upload, FileText, Download, Calendar } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { EvidenceUploadForm } from '@/components/evidence-upload-form'
import { ControlStatusSelector } from '@/components/control-status-selector'
import { format } from 'date-fns'

export default async function ControlDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const control = await getControlById(id)

  if (!control) {
    notFound()
  }

  const evidence = await getEvidenceByControlId(id)

  const statusColors = {
    pass: 'bg-green-50 text-green-700 border-green-200',
    in_progress: 'bg-blue-50 text-blue-700 border-blue-200',
    fail: 'bg-red-50 text-red-700 border-red-200',
    needs_evidence: 'bg-amber-50 text-amber-700 border-amber-200',
    not_started: 'bg-neutral-50 text-neutral-600 border-neutral-200',
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <Link
          href="/controls"
          className="inline-flex items-center text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Controls
        </Link>

        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-sm font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                {control.code}
              </span>
              <Badge className={statusColors[control.status as keyof typeof statusColors]}>
                {control.status.replace('_', ' ')}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{control.name}</h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2">
              {control.category}
            </p>
          </div>

          <ControlStatusSelector controlId={control.id} currentStatus={control.status} />
        </div>
      </div>

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle>Control Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-neutral-700 dark:text-neutral-300">{control.description}</p>
        </CardContent>
      </Card>

      {/* Evidence Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Evidence</CardTitle>
              <CardDescription>
                {evidence.length} file{evidence.length !== 1 ? 's' : ''} uploaded
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Upload Form */}
          <EvidenceUploadForm controlId={control.id} />

          {/* Evidence List */}
          {evidence.length > 0 ? (
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Uploaded Evidence
              </h4>
              {evidence.map((item: any) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-800 rounded-lg"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex items-center justify-center w-10 h-10 bg-blue-50 dark:bg-blue-950 rounded-lg">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-sm truncate">{item.file_name}</h5>
                      <div className="flex items-center gap-4 mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                        <span>Uploaded by {item.uploaded_by?.full_name || 'Unknown'}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {format(new Date(item.uploaded_at), 'MMM d, yyyy')}
                        </span>
                        {item.file_size && (
                          <span>{(item.file_size / 1024).toFixed(0)} KB</span>
                        )}
                      </div>
                      {item.notes && (
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
                          {item.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <a href={item.file_url} target="_blank" rel="noopener noreferrer">
                      <Download className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <Alert>
              <Upload className="w-4 h-4" />
              <AlertDescription>
                No evidence uploaded yet. Upload documents to demonstrate compliance with this
                control.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
