import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import bcrypt from 'bcryptjs'
import { v4 as uuid } from 'uuid'

const useAuthStore = create(persist((set, get) => ({
  user: null,
  users: {}, // { email: { id, email, name, passwordHash } }
  register: async ({ name, email, password }) => {
    const users = { ...get().users }
    if (users[email]) throw new Error('User already exists')
    const passwordHash = await bcrypt.hash(password, 8)
    const id = uuid()
    users[email] = { id, email, name, passwordHash }
    set({ users })
    set({ user: { id, email, name, token: uuid() } })
    return true
  },
  login: async ({ email, password }) => {
    const userRec = get().users[email]
    if (!userRec) throw new Error('User not found')
    const ok = await bcrypt.compare(password, userRec.passwordHash)
    if (!ok) throw new Error('Invalid credentials')
    set({ user: { id: userRec.id, email, name: userRec.name, token: uuid() } })
    return true
  },
  logout: () => set({ user: null })
}), { name: 'forever-auth' }))

export default useAuthStore
