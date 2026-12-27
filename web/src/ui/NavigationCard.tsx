import type { ComponentProps } from 'react'
import './Card.css'
import { IconFace } from './Face.tsx'
import { Icon, type IconName } from './Icon.tsx'
import './NavigationCard.css'

export const NavigationCard = ({
  icon,
  children,
  ...props
}: { icon: IconName } & ComponentProps<'button'>) => (
  <button type="button" className="card row navigation-card" {...props}>
    <IconFace>
      <Icon name={icon} size={20} />
    </IconFace>
    <span className="row-text">
      {children}
      <Icon name="chevron" size={15} />
    </span>
  </button>
)
