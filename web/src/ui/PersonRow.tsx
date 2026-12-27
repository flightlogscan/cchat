import type { ReactNode } from 'react'
import type { Person } from '../state/api.ts'
import { FriendFace } from './Face.tsx'
import './PersonRow.css'

interface Props {
  person: Person
  onOpen?: () => void
  children: ReactNode
}

export const PersonRow = ({ person, onOpen, children }: Props) => (
  <li className="row">
    <FriendFace person={person.id} />
    {onOpen && (
      <button
        type="button"
        className="person-open"
        aria-label={`Block or report ${person.name}`}
        onClick={onOpen}
      />
    )}
    <span className="row-text">
      <span className="person">
        <span className="row-name">{person.name}</span>
        <span className="person-username">{person.username}</span>
      </span>
      <span className="person-actions">{children}</span>
    </span>
  </li>
)
