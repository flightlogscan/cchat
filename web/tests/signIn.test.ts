import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { rememberPlace, returnToPlace } from '../src/state/signIn.ts'
import { useStore } from '../src/state/store.ts'

const place = { hash: '' }

beforeEach(() => {
  const saved = new Map<string, string>()
  vi.stubGlobal('location', place)
  vi.stubGlobal('history', {
    replaceState: (_state: unknown, _title: string, hash: string) => {
      place.hash = hash
    },
  })
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
    removeItem: (key: string) => saved.delete(key),
  })
  useStore.setState({ notice: undefined })
})

afterEach(() => {
  vi.unstubAllGlobals()
})

const signInFrom = (hash: string, backAt: string) => {
  place.hash = hash
  rememberPlace()
  place.hash = backAt
  returnToPlace()
}

test('signing in keeps the invite someone opened', () => {
  signInFrom('#/invite/abc', '')
  expect(place.hash).toBe('#/invite/abc')
  expect(useStore.getState().notice).toBeUndefined()
})

test('a failed sign-in says so and keeps the invite', () => {
  signInFrom('#/invite/abc', '#/sign-in-failed')
  expect(place.hash).toBe('#/invite/abc')
  expect(useStore.getState().notice?.kind).toBe('problem')
})

test('the remembered place is used once', () => {
  signInFrom('#/invite/abc', '')
  place.hash = ''
  returnToPlace()
  expect(place.hash).toBe('')
})

test('a link opened since then wins', () => {
  signInFrom('#/invite/abc', '#/chats/7')
  expect(place.hash).toBe('#/chats/7')
})
