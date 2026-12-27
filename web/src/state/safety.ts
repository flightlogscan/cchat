import { useEffect, useState } from 'react'
import * as api from './api.ts'
import { loadRequests } from './friends.ts'
import { loadChats, report } from './store.ts'

const succeeds = async (request: () => Promise<unknown>) => {
  try {
    await request()
    return true
  } catch (error) {
    report(error)
    return false
  }
}

export const block = (id: number) =>
  succeeds(async () => {
    await api.block(id)
    await Promise.all([loadChats(), loadRequests()])
  })

export const reportPerson = (id: number, reason: api.ReportReason) =>
  succeeds(() => api.reportPerson(id, reason))

export const useBlocked = () => {
  const [blocked, setBlocked] = useState<api.Person[]>()

  useEffect(() => {
    api.fetchBlocked().then(setBlocked, report)
  }, [])

  const unblock = async (id: number) => {
    if (!(await succeeds(() => api.unblock(id)))) return
    setBlocked((people) => people?.filter((person) => person.id !== id))
    await loadChats()
  }
  return { blocked, unblock }
}
