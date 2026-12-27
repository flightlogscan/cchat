import { useBlocked } from '../state/safety.ts'
import { SmallButton } from '../ui/buttons.tsx'
import '../ui/Card.css'
import { PersonRow } from '../ui/PersonRow.tsx'
import './BlockedPeople.css'

export const BlockedPeople = () => {
  const { blocked, unblock } = useBlocked()
  return (
    <div className="blocked-people">
      {blocked?.length === 0 && <p>You haven’t blocked anyone.</p>}
      {blocked && blocked.length > 0 && (
        <ul className="card">
          {blocked.map((person) => (
            <PersonRow key={person.id} person={person}>
              <SmallButton
                aria-label={`Unblock ${person.name}`}
                onClick={() => void unblock(person.id)}
              >
                Unblock
              </SmallButton>
            </PersonRow>
          ))}
        </ul>
      )}
    </div>
  )
}
