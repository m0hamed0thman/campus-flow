import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { ModalProvider } from '../context/ModalContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'

export default function AppLayout() {
  const { loading, error, reload } = useData()
  const [navOpen, setNavOpen] = useState(false)
  const location = useLocation()

  // Close the mobile menu and return to the top whenever the page changes
  useEffect(() => {
    setNavOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  let content = <Outlet />
  if (loading) content = <LoadingState />
  else if (error) content = <ErrorState message={error} onRetry={reload} />

  return (
    <ModalProvider>
      <div className="app-shell">
        <Sidebar open={navOpen} />
        {navOpen && <div className="sidebar-overlay" onClick={() => setNavOpen(false)} />}

        <div className="main-column">
          <Navbar onMenuClick={() => setNavOpen(true)} />
          <main className="page">{content}</main>
        </div>
      </div>
    </ModalProvider>
  )
}
