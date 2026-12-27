import { useState } from 'react'
import type { ReportReason } from '../state/api.ts'
import { reportPerson } from '../state/safety.ts'
import '../ui/Card.css'
import { Sheet } from '../ui/Sheet.tsx'
import './ReportSheet.css'

const REASONS: [ReportReason, string][] = [
  ['spam', 'Spam'],
  ['harassment', 'Harassment'],
  ['other', 'Something Else'],
]

interface Props {
  id: number
  name: string
  onClose: () => void
  onReported: () => void
}

export const ReportSheet = ({ id, name, onClose, onReported }: Props) => {
  const [sending, setSending] = useState(false)

  const send = async (reason: ReportReason) => {
    setSending(true)
    if (await reportPerson(id, reason)) onReported()
    else setSending(false)
  }

  return (
    <Sheet title={`Report ${name}`} onClose={onClose}>
      <p>They won’t be told.</p>
      <ul className="card report-reasons">
        {REASONS.map(([reason, label]) => (
          <li key={reason}>
            <button
              type="button"
              className="row"
              disabled={sending}
              onClick={() => void send(reason)}
            >
              <span className="row-text">{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}
