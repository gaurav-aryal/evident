'use client'

import { useState } from 'react'
import { updateControlStatus } from '@/app/actions/controls'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'
import { Alert, AlertDescription } from './ui/alert'

const statusOptions = [
  { value: 'not_started', label: 'Not Started' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'needs_evidence', label: 'Needs Evidence' },
  { value: 'pass', label: 'Pass' },
  { value: 'fail', label: 'Fail' },
]

export function ControlStatusSelector({
  controlId,
  currentStatus,
}: {
  controlId: string
  currentStatus: string
}) {
  const [status, setStatus] = useState(currentStatus)
  const [error, setError] = useState<string | null>(null)

  async function handleStatusChange(newStatus: string) {
    setError(null)
    const previousStatus = status
    setStatus(newStatus)

    const result = await updateControlStatus(controlId, newStatus)

    if (result?.error) {
      setError(result.error)
      setStatus(previousStatus)
    }
  }

  return (
    <div className="space-y-2">
      <Select value={status} onValueChange={handleStatusChange}>
        <SelectTrigger className="w-[200px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {statusOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {error && (
        <Alert variant="destructive" className="mt-2">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
