import { useState } from 'react'
import type { Person } from '../state/api.ts'
import { usePeople } from '../state/friends.ts'
import { replaceRoute } from '../state/route.ts'
import { SearchField } from '../ui/SearchField.tsx'
import { Sheet } from '../ui/Sheet.tsx'
import './AddFriendSheet.css'
import { FoundPeople } from './FoundPeople.tsx'
import { FriendRequests } from './FriendRequests.tsx'
import { InviteLink } from './InviteLink.tsx'
import { PersonSheet } from './PersonSheet.tsx'

const close = () => {
  replaceRoute({ name: 'chats' })
}

export const AddFriendSheet = () => {
  const [typed, setTyped] = useState('')
  const [opened, setOpened] = useState<Person>()
  const { people, update, remove } = usePeople(typed)
  const searching = typed.trim() !== ''
  if (opened) {
    return (
      <PersonSheet
        id={opened.id}
        name={opened.name}
        onClose={() => {
          setOpened(undefined)
        }}
        onBlocked={() => {
          remove(opened.id)
          setOpened(undefined)
        }}
      />
    )
  }
  return (
    <Sheet
      title="Add a Friend"
      onClose={close}
      bar={
        <search>
          <SearchField
            label="Find friends by username"
            placeholder="Find friends…"
            look="glass"
            typed={typed}
            onType={setTyped}
          />
        </search>
      }
    >
      <div className="friend-tray">
        <div className={searching ? 'covered' : ''}>
          <InviteLink />
          <FriendRequests onOpen={setOpened} />
        </div>
        {searching && <FoundPeople people={people} onAsked={update} onOpen={setOpened} />}
      </div>
    </Sheet>
  )
}
