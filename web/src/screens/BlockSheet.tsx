import { block } from '../state/safety.ts'
import { ConfirmSheet } from '../ui/ConfirmSheet.tsx'

interface Props {
  id: number
  name: string
  reported: boolean
  onClose: () => void
  onBlocked: () => void
}

export const BlockSheet = ({ id, name, reported, onClose, onBlocked }: Props) => (
  <ConfirmSheet
    title={reported ? 'Report Sent' : `Block ${name}?`}
    action="Block"
    cancel={reported ? 'Not Now' : 'Cancel'}
    onConfirm={async () => {
      if (await block(id)) onBlocked()
    }}
    onClose={onClose}
  >
    {reported && `You can also block ${name}. `}
    You won’t see or message each other, and they won’t be told.
  </ConfirmSheet>
)
