import { type ReactNode, useState } from 'react'
import { WideButton } from './buttons.tsx'
import './ConfirmSheet.css'
import { Sheet } from './Sheet.tsx'

interface Props {
  title: string
  action: string
  cancel?: string
  onConfirm: () => Promise<unknown>
  onClose: () => void
  children: ReactNode
}

export const ConfirmSheet = ({
  title,
  action,
  cancel = 'Cancel',
  onConfirm,
  onClose,
  children,
}: Props) => {
  const [working, setWorking] = useState(false)

  const confirm = async () => {
    setWorking(true)
    await onConfirm()
    setWorking(false)
  }

  return (
    <Sheet title={title} closeButton={false} onClose={onClose}>
      <p className="confirm-message">{children}</p>
      <div className="confirm-buttons">
        <WideButton look="destructive" disabled={working} onClick={() => void confirm()}>
          {action}
        </WideButton>
        <WideButton look="flat" onClick={onClose}>
          {cancel}
        </WideButton>
      </div>
    </Sheet>
  )
}
