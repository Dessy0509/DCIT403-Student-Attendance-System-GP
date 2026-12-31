import { useMemo, useState } from 'react'
import {
  Bell, CalendarDays, ChevronDown, ChevronRight, CircleCheck,
  Clock3, LayoutDashboard, MessageSquareText, Search, Settings,
  UsersRound, AlertTriangle, UserRoundCheck, GraduationCap,
  Check, X, Menu, ArrowUpRight,
} from 'lucide-react'
import './App.css'

type AttendanceStatus = 'present' | 'absent' | 'late'
type Student = { id: number; name: string; surname: string; status: AttendanceStatus; gender: 'Boy' | 'Girl'; streak: number }

const initialStudents: Student[] = [
  { id: 1, name: 'Kwame', surname: 'Mensah', status: 'present', gender: 'Boy', streak: 0 },
  { id: 2, name: 'Ama', surname: 'Asante', status: 'present', gender: 'Girl', streak: 0 },
  { id: 3, name: 'Kofi', surname: 'Boateng', status: 'absent', gender: 'Boy', streak: 6 },
  { id: 4, name: 'Akua', surname: 'Owusu', status: 'late', gender: 'Girl', streak: 0 },
  { id: 5, name: 'Yaw', surname: 'Addo', status: 'present', gender: 'Boy', streak: 0 },
  { id: 6, name: 'Esi', surname: 'Agyeman', status: 'present', gender: 'Girl', streak: 0 },
]

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Attendance', icon: UserRoundCheck },
  { label: 'Students', icon: UsersRound },
  { label: 'Notifications', icon: MessageSquareText, badge: 4 },
  { label: 'Calendar', icon: CalendarDays },
]

function App() {
  const [activeNav, setActiveNav] = useState('Dashboard')
  const [students, setStudents] = useState(initialStudents)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | AttendanceStatus>('all')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [approved, setApproved] = useState<number[]>([])

  const filteredStudents = useMemo(() => students.filter((student) => {
    const matchesSearch = `${student.name} ${student.surname}`.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'all' || student.status === filter
    return matchesSearch && matchesFilter
  }), [students, search, filter])

  const counts = {
    present: students.filter((student) => student.status === 'present').length,
    absent: students.filter((student) => student.status === 'absent').length,
    late: students.filter((student) => student.status === 'late').length,
  }

  const setStatus = (id: number, status: AttendanceStatus) => {
    setStudents((current) => current.map((student) => student.id === id ? { ...student, status } : student))
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={22} strokeWidth={2.4} /></div>
          <div><strong>SchoolAttend</strong><span>Intelligent monitoring</span></div>
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          <p className="nav-label">Workspace</p>
          {navItems.map(({ label, icon: Icon, badge }) => (
            <button
              type="button"
              key={label}
              className={`nav-item ${activeNav === label ? 'active' : ''}`}
              onClick={() => { setActiveNav(label); setSidebarOpen(false) }}
            >
              <Icon size={18} />
              <span>{label}</span>
              {badge ? <b className="nav-badge">{badge}</b> : null}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="nav-item"><Settings size={18} /><span>Settings</span></button>
          <div className="profile">
            <div className="avatar">AM</div>
            <div><strong>Agnes Mensah</strong><span>Class Teacher</span></div>
            <ChevronRight size={16} />
          </div>
        </div>
      </aside>

      {sidebarOpen ? <button className="sidebar-backdrop" aria-label="Close menu" onClick={() => setSidebarOpen(false)} /> : null}

      <main className="main-content">
        <header className="topbar">
          <button type="button" className="menu-button" aria-label="Open menu" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <div className="page-heading">
            <p>Tuesday, 31 December 2026</p>
            <h1>{activeNav === 'Dashboard' ? 'Good morning, Agnes' : activeNav}</h1>
          </div>
          <div className="top-actions">
            <button type="button" className="icon-button" aria-label="Notifications"><Bell size={19} /><span className="notification-dot" /></button>
            <button type="button" className="school-switcher"><span className="school-icon">SA</span><span><small>School</small><strong>St. Andrews Primary</strong></span><ChevronDown size={16} /></button>
          </div>
        </header>

        <div className="dashboard">
          <section className="stats-grid" aria-label="Attendance summary">
            <article className="stat-card"><div className="stat-icon green"><UserRoundCheck size={20} /></div><div><p>Present today</p><strong>{counts.present + 18}</strong><span className="trend positive"><ArrowUpRight size={13} /> 4.2% from last week</span></div></article>
            <article className="stat-card"><div className="stat-icon amber"><Clock3 size={20} /></div><div><p>Late arrivals</p><strong>{counts.late + 2}</strong><span>Morning check-in</span></div></article>
            <article className="stat-card"><div className="stat-icon red"><UsersRound size={20} /></div><div><p>Absent today</p><strong>{counts.absent + 3}</strong><span>Parent alerts queued</span></div></article>
            <article className="stat-card"><div className="stat-icon blue"><CircleCheck size={20} /></div><div><p>Attendance rate</p><strong>92.8%</strong><span>Term average</span></div></article>
          </section>

          <div className="content-grid">
            <section className="card attendance-card">
              <div className="card-header">
                <div><p className="eyebrow">Daily register</p><h2>Class 4A attendance</h2></div>
                <button type="button" className="period-button"><CalendarDays size={16} /> Morning <ChevronDown size={15} /></button>
              </div>

              <div className="attendance-toolbar">
                <label className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search pupil" /></label>
                <div className="filter-tabs">
                  {(['all', 'present', 'absent', 'late'] as const).map((item) => (
                    <button type="button" key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item === 'all' ? 'All' : item[0].toUpperCase() + item.slice(1)}</button>
                  ))}
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead><tr><th>Pupil</th><th>Gender</th><th>Morning</th><th>After lunch</th><th>Consecutive absence</th></tr></thead>
                  <tbody>
                    {filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td><div className="pupil"><div className="pupil-avatar">{student.name[0]}{student.surname[0]}</div><div><strong>{student.name} {student.surname}</strong><span>ADM-{2400 + student.id}</span></div></div></td>
                        <td>{student.gender}</td>
                        <td><div className="status-actions">
                          {(['present', 'absent', 'late'] as const).map((status) => (
                            <button type="button" aria-label={`Mark ${student.name} ${status}`} key={status} className={`status-button ${status} ${student.status === status ? 'selected' : ''}`} onClick={() => setStatus(student.id, status)}>
                              {status === 'present' ? <Check size={14} /> : status === 'absent' ? <X size={14} /> : <Clock3 size={13} />}
                            </button>
                          ))}
                        </div></td>
                        <td>{student.status === 'present' ? <span className="complete-mark">✓</span> : <span className="dash-mark">—</span>}</td>
                        <td>{student.streak >= 5 ? <span className="streak-alert"><AlertTriangle size={14} /> {student.streak} days</span> : <span className="zero-streak">0 days</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="card-footer"><span>{filteredStudents.length} pupils shown</span><button type="button" className="primary-button">Save morning roll call</button></div>
            </section>

            <aside className="right-column">
              <section className="card attention-card">
                <div className="card-header compact"><div><p className="eyebrow">Needs attention</p><h2>Parent notifications</h2></div><span className="count-badge">4</span></div>
                <div className="notification-list">
                  {[
                    { id: 1, name: 'Kofi Boateng', type: 'Absent 6 days', time: '9:42 AM', tone: 'danger' },
                    { id: 2, name: 'Akua Owusu', type: 'Late arrival', time: '8:18 AM', tone: 'warning' },
                    { id: 3, name: 'Nana Appiah', type: 'Left after break', time: '12:44 PM', tone: 'urgent' },
                  ].map((item) => (
                    <div className="notification-row" key={item.id}>
                      <div className={`alert-icon ${item.tone}`}><AlertTriangle size={16} /></div>
                      <div className="notification-info"><strong>{item.name}</strong><span>{item.type} · {item.time}</span></div>
                      {approved.includes(item.id) ? <span className="approved"><Check size={13} /> Approved</span> : <button type="button" aria-label={`Approve message for ${item.name}`} onClick={() => setApproved((current) => [...current, item.id])}>Approve</button>}
                    </div>
                  ))}
                </div>
                <button type="button" className="text-button">View all notifications <ChevronRight size={15} /></button>
              </section>

              <section className="card week-card">
                <div className="card-header compact"><div><p className="eyebrow">This week</p><h2>Attendance overview</h2></div><button type="button" className="icon-button small"><ChevronRight size={16} /></button></div>
                <div className="week-bars">
                  {[92, 96, 88, 94, 82].map((height, index) => <div className="bar-column" key={index}><div className="bar-track"><div className={index === 4 ? 'bar today' : 'bar'} style={{ height: `${height}%` }} /></div><span>{['M','T','W','T','F'][index]}</span></div>)}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
