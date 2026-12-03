import { ArrowUpRight, CheckSquare2, CircleHelp, House, ListTodo } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const pageTitles = {
  '/': 'Home',
  '/tasks': 'Tasks',
}

function Layout() {
  const { pathname } = useLocation()
  const pageTitle = pageTitles[pathname] ?? 'Workspace'

  return (
    <div className="workspace">
      <aside className="sidebar">
        <Link className="brand" to="/" aria-label="Taskflow home">
          <span className="brand-mark"><CheckSquare2 size={21} strokeWidth={2.5} /></span>
          <span>taskflow<span className="brand-period">.</span></span>
        </Link>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <House size={18} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/tasks" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <ListTodo size={18} />
            <span>Tasks</span>
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="note-icon"><CircleHelp size={17} /></span>
            <div>
              <strong>Keep it moving</strong>
              <p>One task at a time.</p>
            </div>
            <ArrowUpRight size={15} className="note-arrow" />
          </div>
          <div className="profile">
            <div className="avatar">W</div>
            <div className="profile-copy"><strong>My workspace</strong><span>Personal plan</span></div>
            <span className="profile-menu" aria-hidden="true">···</span>
          </div>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-divider">/</span><strong>{pageTitle}</strong></div>
          <div className="topbar-right"><span className="online-dot" /> All changes saved</div>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Layout
