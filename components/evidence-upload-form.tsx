'use client'

import { useState } from 'react'
import { uploadEvidence } from '@/app/actions/evidence'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { Alert, AlertDescription } from './ui/alert'
import { Upload, Loader2 } from 'lucide-react'

export function EvidenceUploadForm({ controlId }: { controlId: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    setSuccess(false)

    formData.append('controlId', controlId)

    const result = await uploadEvidence(formData)

    if (result?.error) {
      setError(result.error)
      setLoading(false)
    } else {
      setSuccess(true)
      setLoading(false)
      // Reset form
      const form = document.getElementById('evidence-form') as HTMLFormElement
      form?.reset()
      setTimeout(() => setSuccess(false), 3000)
    }
  }

  return (
    <form id="evidence-form" action={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert>
          <AlertDescription>Evidence uploaded successfully!</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="file">Upload File</Label>
          <Input
            id="file"
            name="file"
            type="file"
            required
            disabled={loading}
            accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
          />
          <p className="text-xs text-neutral-500">
            Accepted formats: PDF, DOC, DOCX, TXT, PNG, JPG
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notes (Optional)</Label>
          <Textarea
            id="notes"
            name="notes"
            placeholder="Add any additional context or notes..."
            disabled={loading}
            rows={3}
          />
        </div>
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Uploading...
          </>
        ) : (
          <>
            <Upload className="w-4 h-4 mr-2" />
            Upload Evidence
          </>
        )}
      </Button>
    </form>
  )
}
