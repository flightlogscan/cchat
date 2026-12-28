import { AppleButton } from '../ui/AppleButton.tsx'
import { GoogleButton } from '../ui/GoogleButton.tsx'
import { Plate } from '../ui/Plate.tsx'
import './SignIn.css'

export const SignIn = () => (
  <main className="sign-in">
    <Plate icon="toilet" size={224} />
    <h1>CrapChat</h1>
    <p>The “Number 2” app</p>
    <AppleButton />
    <GoogleButton />
  </main>
)
