import { signOut } from '../state/store.ts'
import { WideButton } from '../ui/buttons.tsx'
import { NavigationCard } from '../ui/NavigationCard.tsx'
import './Settings.css'

interface Props {
  onBlocked: () => void
  onDelete: () => void
}

export const Settings = ({ onBlocked, onDelete }: Props) => (
  <div className="settings">
    <NavigationCard icon="blocked" onClick={onBlocked}>
      Blocked People
    </NavigationCard>
    <WideButton look="card" onClick={() => void signOut()}>
      <span className="sign-out">Sign Out</span>
    </WideButton>
    <WideButton look="destructive" onClick={onDelete}>
      Delete Account
    </WideButton>
  </div>
)
