import { ApiError } from './api.ts'
import { report } from './store.ts'

const PLACE = 'place-before-sign-in'
const FAILED = '#/sign-in-failed'

export const rememberPlace = () => {
  sessionStorage.setItem(PLACE, location.hash)
}

export const returnToPlace = () => {
  const failed = location.hash === FAILED
  if (location.hash && !failed) return
  const place = sessionStorage.getItem(PLACE)
  sessionStorage.removeItem(PLACE)
  if (failed || place) history.replaceState(null, '', place ?? '#/')
  if (failed) report(new ApiError(0, 'Sign-in didn’t work. Try again.'))
}
