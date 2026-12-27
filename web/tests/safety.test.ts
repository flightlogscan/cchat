import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { block } from '../src/state/safety.ts'
import { useStore } from '../src/state/store.ts'

const nina = { id: 7, name: 'Nina', username: 'nina', friendship: 'received' as const }
const chat = { id: 3, friend_id: 7, friend: 'Nina', unread: 0 }
let blockResponse: Response

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('fetch', (_: string, { method }: { method: string }) =>
    Promise.resolve(method === 'POST' ? blockResponse : Response.json([])),
  )
  useStore.setState({ chats: [chat], requests: [nina], notice: undefined })
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

test('blocking someone removes their chat and friend request', async () => {
  blockResponse = Response.json({ id: 7 }, { status: 201 })
  expect(await block(7)).toBe(true)
  expect(useStore.getState()).toMatchObject({ chats: [], requests: [] })
})

test('a block that fails keeps everything and says why', async () => {
  blockResponse = Response.json({ error: 'No' }, { status: 500 })
  expect(await block(7)).toBe(false)
  expect(useStore.getState()).toMatchObject({
    chats: [chat],
    requests: [nina],
    notice: { kind: 'problem', text: 'No' },
  })
})
