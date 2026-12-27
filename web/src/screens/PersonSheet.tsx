import { useState } from 'react'
import { WideButton } from '../ui/buttons.tsx'
import { Sheet } from '../ui/Sheet.tsx'
import { BlockSheet } from './BlockSheet.tsx'
import './PersonSheet.css'
import { ReportSheet } from './ReportSheet.tsx'

interface Props {
  id: number
  name: string
  onClose: () => void
  onBlocked: () => void
}

export const PersonSheet = ({ id, name, onClose, onBlocked }: Props) => {
  const [step, setStep] = useState<'choose' | 'block' | 'report' | 'reported'>('choose')
  if (step === 'report') {
    return (
      <ReportSheet
        id={id}
        name={name}
        onClose={onClose}
        onReported={() => {
          setStep('reported')
        }}
      />
    )
  }
  if (step !== 'choose') {
    return (
      <BlockSheet
        id={id}
        name={name}
        reported={step === 'reported'}
        onClose={onClose}
        onBlocked={onBlocked}
      />
    )
  }
  return (
    <Sheet title={name} onClose={onClose}>
      <div className="person-choices">
        <WideButton
          look="card"
          onClick={() => {
            setStep('report')
          }}
        >
          Report
        </WideButton>
        <WideButton
          look="destructive"
          onClick={() => {
            setStep('block')
          }}
        >
          Block
        </WideButton>
      </div>
    </Sheet>
  )
}
