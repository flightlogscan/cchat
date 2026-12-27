import { deleteAccount } from '../state/store.ts'
import { ConfirmSheet } from '../ui/ConfirmSheet.tsx'

export const DeleteAccount = ({ onClose }: { onClose: () => void }) => (
  <ConfirmSheet
    title="Delete Account?"
    action="Delete Account"
    onConfirm={deleteAccount}
    onClose={onClose}
  >
    This erases your profile, toilets, friends and every chat, for your friends too. You can’t undo
    it.
  </ConfirmSheet>
)
