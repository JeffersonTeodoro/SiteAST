import React, { createContext, useContext, useEffect, useState } from 'react'

const LogoContext = createContext()

export function LogoProvider({ children }) {
  const [logoVariant, setLogoVariant] = useState(() => {
    try {
      const v = localStorage.getItem('logoVariant')
      return v || 'horizontal'
    } catch (e) {
      return 'horizontal'
    }
  })

  // persist and allow cross-tab sync
  useEffect(() => {
    try {
      localStorage.setItem('logoVariant', logoVariant)
    } catch (e) {}
  }, [logoVariant])

  useEffect(() => {
    function onStorage(e) {
      if (e.key === 'logoVariant') {
        setLogoVariant(e.newValue || 'horizontal')
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return (
    <LogoContext.Provider value={{ logoVariant, setLogoVariant }}>
      {children}
    </LogoContext.Provider>
  )
}

export function useLogo() {
  const ctx = useContext(LogoContext)
  if (!ctx) throw new Error('useLogo must be used within LogoProvider')
  return ctx
}
