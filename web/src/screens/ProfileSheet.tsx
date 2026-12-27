import { useState } from 'react'
import type { Toilet } from '../state/api.ts'
import { replaceRoute } from '../state/route.ts'
import { NavigationCard } from '../ui/NavigationCard.tsx'
import { Plate } from '../ui/Plate.tsx'
import '../ui/Say.css'
import { Sheet } from '../ui/Sheet.tsx'
import { BlockedPeople } from './BlockedPeople.tsx'
import { DeleteAccount } from './DeleteAccount.tsx'
import { ProfileName } from './ProfileName.tsx'
import './ProfileSheet.css'
import { Settings } from './Settings.tsx'
import { Toilets } from './Toilets.tsx'

interface Props {
  id: number
  name: string
  username: string
  toilets: Toilet[]
}

const close = () => {
  replaceRoute({ name: 'chats' })
}

export const ProfileSheet = ({ id, name, username, toilets }: Props) => {
  const [showing, setShowing] = useState<'profile' | 'settings' | 'blocked' | 'deleting'>('profile')
  const openSettings = () => {
    setShowing('settings')
  }
  switch (showing) {
    case 'deleting':
      return <DeleteAccount onClose={openSettings} />
    case 'blocked':
      return (
        <Sheet title="Blocked People" onBack={openSettings} onClose={close}>
          <BlockedPeople />
        </Sheet>
      )
    case 'settings':
      return (
        <Sheet
          title="Settings"
          onBack={() => {
            setShowing('profile')
          }}
          onClose={close}
        >
          <Settings
            onBlocked={() => {
              setShowing('blocked')
            }}
            onDelete={() => {
              setShowing('deleting')
            }}
          />
        </Sheet>
      )
    case 'profile':
      return (
        <Sheet title="Profile" onClose={close}>
          <div className="profile">
            <div className="say">
              <Plate person={id} size={88} />
              <ProfileName name={name} />
              <p>{username}</p>
            </div>
            <Toilets toilets={toilets} />
            <NavigationCard icon="gear" onClick={openSettings}>
              Settings
            </NavigationCard>
          </div>
        </Sheet>
      )
  }
}
