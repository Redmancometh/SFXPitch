/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'
import { apiRequest } from '../lib/api'

const AppContext = createContext(undefined)

export function AppProvider({ children }) {
  const [booting, setBooting] = useState(true)
  const [session, setSession] = useState(null)
  const [content, setContent] = useState(null)
  const [loginPending, setLoginPending] = useState(false)
  const [authError, setAuthError] = useState('')
  const [contentError, setContentError] = useState('')

  const loadContent = useCallback(async () => {
    const payload = await apiRequest('/api/presentation/content')
    setContent(payload)
    setContentError('')
    return payload
  }, [])

  const bootstrap = useCallback(async () => {
    setBooting(true)
    setContentError('')

    try {
      const sessionState = await apiRequest('/api/auth/session')

      if (!sessionState.authenticated) {
        setSession(null)
        setContent(null)
        return
      }

      setSession(sessionState)
      await loadContent()
    } catch (error) {
      setSession(null)
      setContent(null)
      setContentError(error.message)
    } finally {
      setBooting(false)
    }
  }, [loadContent])

  useEffect(() => {
    let active = true

    const run = async () => {
      if (!active) {
        return
      }

      await bootstrap()
    }

    run()

    return () => {
      active = false
    }
  }, [bootstrap])

  const login = useCallback(
    async ({ username, password }) => {
      setLoginPending(true)
      setAuthError('')

      try {
        const sessionState = await apiRequest('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ username, password })
        })

        setSession(sessionState)
        await loadContent()
      } catch (error) {
        setSession(null)
        setContent(null)
        setAuthError(error.message)
        throw error
      } finally {
        setLoginPending(false)
      }
    },
    [loadContent]
  )

  const logout = useCallback(async () => {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' })
    } finally {
      setSession(null)
      setContent(null)
      setAuthError('')
      setContentError('')
    }
  }, [])

  const value = useMemo(
    () => ({
      booting,
      session,
      content,
      loginPending,
      authError,
      contentError,
      login,
      logout,
      refreshContent: loadContent,
      clearAuthError: () => setAuthError('')
    }),
    [authError, booting, content, contentError, loadContent, login, loginPending, logout, session]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppState() {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error('useAppState must be used within AppProvider')
  }

  return context
}

export function usePresentationData() {
  const { content } = useAppState()

  if (!content) {
    throw new Error('Presentation content is not loaded')
  }

  return content
}
