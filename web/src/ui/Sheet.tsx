import { type ReactNode, useEffect, useId, useRef } from 'react'
import { RoundButton } from './buttons.tsx'
import './Sheet.css'
import { useSwipeDown } from './useSwipeDown.ts'

interface Props {
  title: string
  bar?: ReactNode
  closeButton?: boolean
  onBack?: () => void
  onClose: () => void
  children: ReactNode
}

export const Sheet = ({ title, bar, closeButton = true, onBack, onClose, children }: Props) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const swipe = useSwipeDown(dialog, onClose)

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  useEffect(() => {
    dialog.current?.focus()
  }, [title])

  return (
    <dialog
      ref={dialog}
      className="sheet glass"
      tabIndex={-1}
      {...(bar ? { 'aria-label': title } : { 'aria-labelledby': titleId })}
      onClose={onClose}
      onClick={({ clientY, currentTarget }) => {
        if (clientY && clientY < currentTarget.getBoundingClientRect().top) onClose()
      }}
    >
      <div className={`sheet-bar ${bar ? 'custom' : ''}`} {...swipe}>
        {bar}
        {closeButton && (
          <RoundButton
            icon={onBack ? 'back' : 'close'}
            label={onBack ? 'Back' : 'Close'}
            look={bar ? 'glass' : 'flat'}
            onClick={onBack ?? onClose}
          />
        )}
        {!bar && <h2 id={titleId}>{title}</h2>}
      </div>
      <div className="sheet-content">{children}</div>
    </dialog>
  )
}
