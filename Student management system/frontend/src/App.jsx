import { useMemo, useState } from 'react'
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react'
import './App.css'

const students = [
  { id: 1, name: 'Asha Rao', roll: 'CS2401', email: 'asha.rao@sms.test', department: 'CSE', semester: 3, status: 'Active', attendance: 92, grade: 'A+' },
  { id: 2, name: 'Ravi Kumar', roll: 'CS2402', email: 'ravi.kumar@sms.test', department: 'CSE', semester: 3, status: 'Active', attendance: 84, grade: 'A' },
  { id: 3, name: 'Meera Nair', roll: 'IS2403', email: 'meera.nair@sms.test', department: 'ISE', semester: 3, status: 'Active', attendance: 78, grade: 'B+' },
  { id: 4, name: 'Arjun Shah', roll: 'EC2404', email: 'arjun.shah@sms.test', department: 'ECE', semester: 3, status: 'Inactive', attendance: 68, grade: 'B' },
  { id: 5, name: 'Diya Patel', roll: 'ME2405', email: 'diya.patel@sms.test', department: 'ME', semester: 2, status: 'Active', attendance: 95, grade: 'O' },
]

const courses = [
  { code: 'CS301', title: 'Data Structures', department: 'CSE', semester: 3, credits: 4, students: 28, color: '#7357ff' },
  { code: 'CS302', title: 'Database Systems', department: 'CSE', semester: 3, credits: 4, students: 26, color: '#14a9a5' },
  { code: 'MA201', title: 'Discrete Mathematics', department: 'CSE', semester: 2, credits: 3, students: 31, color: '#f1a449' },
  { code: 'EC201', title: 'Digital Electronics', department: 'ECE', semester: 2, credits: 4, students: 22, color: '#ef6b8c' },
]

const navItems = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: UsersRound },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
  { id: 'marks', label: 'Marks & grades', icon: GraduationCap },
]

function Logo() {
  return (
    <div className="brand">
      <div className="brand-mark"><GraduationCap size={23} /></div>
      <div><strong>CampusFlow</strong><span>Student management</span></div>
    </div>
  )
}

function Login({ onLogin }) {
  const [role, setRole] = useState('admin')
  const [email, setEmail] = useState('admin@sms.test')
  const [password, setPassword] = useState('Admin@123')

  function submit(event) {
    event.preventDefault()
    onLogin(role)
  }

  function chooseRole(nextRole) {
    setRole(nextRole)
    setEmail(nextRole === 'admin' ? 'admin@sms.test' : 'asha.rao@sms.test')
    setPassword(nextRole === 'admin' ? 'Admin@123' : 'Student@123')
  }

  return (
    <div className="login-page">
      <aside className="login-story">
        <Logo />
        <div className="story-copy">
          <span className="eyebrow"><Sparkles size={15} /> Built for better campuses</span>
          <h1>Every student journey,<br /><em>one clear view.</em></h1>
          <p>Manage academic records, attendance and performance with a calm workspace designed for busy campus teams.</p>
          <div className="story-stats">
            <div><strong>1,248</strong><span>Active students</span></div>
            <div><strong>64</strong><span>Courses</span></div>
            <div><strong>98%</strong><span>Records complete</span></div>
          </div>
        </div>
        <div className="story-orbit orbit-one"></div>
        <div className="story-orbit orbit-two"></div>
      </aside>
      <main className="login-panel">
        <form className="login-card" onSubmit={submit}>
          <span className="login-kicker">WELCOME BACK</span>
          <h2>Sign in to CampusFlow</h2>
          <p>Choose a demo role and explore the workspace.</p>
          <div className="role-switch">
            <button type="button" className={role === 'admin' ? 'active' : ''} onClick={() => chooseRole('admin')}><ShieldCheck size={18} /> Admin</button>
            <button type="button" className={role === 'student' ? 'active' : ''} onClick={() => chooseRole('student')}><UserRound size={18} /> Student</button>
          </div>
          <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          <div className="form-row"><label className="check"><input type="checkbox" /> Keep me signed in</label><button type="button" className="text-button">Forgot password?</button></div>
          <button className="primary-button" type="submit">Sign in to {role === 'admin' ? 'admin' : 'student'} portal <span>→</span></button>
          <div className="demo-note"><Sparkles size={16} /> Demo credentials are filled automatically.</div>
        </form>
      </main>
    </div>
  )
}

function Sidebar({ page, setPage, role, close }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-top"><Logo /><button className="mobile-close" onClick={close}><X /></button></div>
      <nav>
        <span className="nav-label">{role === 'admin' ? 'WORKSPACE' : 'MY CAMPUS'}</span>
        {(role === 'admin' ? navItems : [
          { id: 'portal', label: 'My overview', icon: LayoutDashboard },
          { id: 'courses', label: 'My courses', icon: BookOpen },
          { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
          { id: 'marks', label: 'My marks', icon: GraduationCap },
        ]).map(({ id, label, icon: Icon }) => (
          <button key={id} className={page === id ? 'active' : ''} onClick={() => { setPage(id); close() }}><Icon size={19} /><span>{label}</span></button>
        ))}
      </nav>
      <div className="sidebar-help">
        <div className="help-icon"><Sparkles size={18} /></div>
        <strong>Need assistance?</strong>
        <span>Explore the campus guide or contact support.</span>
        <button>Open help center</button>
      </div>
      <div className="sidebar-footer"><span className="avatar small">AK</span><div><strong>Admin Office</strong><span>Campus administrator</span></div><ChevronDown size={16} /></div>
    </aside>
  )
}

function Topbar({ title, subtitle, openMenu, onLogout }) {
  return (
    <header className="topbar">
      <button className="menu-button" onClick={openMenu}><Menu /></button>
      <div><h1>{title}</h1><p>{subtitle}</p></div>
      <div className="topbar-actions">
        <label className="global-search"><Search size={18} /><input placeholder="Search anything…" /></label>
        <button className="icon-button" aria-label="Notifications"><Bell size={20} /><i></i></button>
        <button className="profile-button"><span className="avatar">AK</span><span className="profile-copy"><strong>Admin Office</strong><small>Administrator</small></span><ChevronDown size={16} /></button>
        <button className="logout-button" onClick={onLogout} aria-label="Log out"><LogOut size={18} /></button>
      </div>
    </header>
  )
}

function StatCard({ icon: Icon, label, value, detail, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={21} /></div>
      <div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>
    </article>
  )
}

function Dashboard() {
  return (
    <>
      <div className="welcome-row">
        <div><span className="eyebrow dark">TUESDAY, 18 DECEMBER</span><h2>Good morning, Admin <span>👋</span></h2><p>Here is what is happening across your campus today.</p></div>
        <button className="primary-button compact"><span>＋</span> Add student</button>
      </div>
      <div className="stat-grid">
        <StatCard icon={UsersRound} label="Active students" value="1,248" detail="+42 this semester" tone="purple" />
        <StatCard icon={BookOpen} label="Active courses" value="64" detail="12 departments" tone="teal" />
        <StatCard icon={ClipboardCheck} label="Avg. attendance" value="87.4%" detail="+2.1% vs last month" tone="orange" />
        <StatCard icon={GraduationCap} label="Avg. grade" value="B+" detail="Across all courses" tone="pink" />
      </div>
      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-head"><div><h3>Enrollment overview</h3><p>New students over the last 6 months</p></div><button>Last 6 months <ChevronDown size={15} /></button></div>
          <div className="bar-chart">
            {[52, 68, 58, 82, 72, 94].map((height, i) => <div className="bar-column" key={i}><div className="bar-value">{[82, 104, 91, 128, 114, 148][i]}</div><div className="bar" style={{ height: `${height}%` }}></div><span>{['Jul','Aug','Sep','Oct','Nov','Dec'][i]}</span></div>)}
          </div>
        </section>
        <section className="panel department-panel">
          <div className="panel-head"><div><h3>Students by department</h3><p>Active enrollment distribution</p></div></div>
          {[['CSE', 34, '#7357ff'], ['ISE', 25, '#14a9a5'], ['ECE', 21, '#f1a449'], ['ME', 12, '#ef6b8c'], ['CE', 8, '#8ea2b7']].map(([name, value, color]) => <div className="progress-row" key={name}><div><span>{name}</span><strong>{value}%</strong></div><div className="progress"><i style={{ width: `${value}%`, background: color }}></i></div></div>)}
        </section>
        <section className="panel table-panel">
          <div className="panel-head"><div><h3>Recently added students</h3><p>Latest student records in the system</p></div><button className="text-button">View all →</button></div>
          <div className="table-scroll"><table><thead><tr><th>Student</th><th>Roll number</th><th>Department</th><th>Status</th></tr></thead><tbody>{students.slice(0, 4).map(s => <tr key={s.id}><td><span className="avatar">{s.name.split(' ').map(n => n[0]).join('')}</span><div><strong>{s.name}</strong><small>{s.email}</small></div></td><td>{s.roll}</td><td>{s.department}</td><td><span className={`status ${s.status.toLowerCase()}`}>{s.status}</span></td></tr>)}</tbody></table></div>
        </section>
        <section className="panel attention-panel">
          <div className="panel-head"><div><h3>Needs attention</h3><p>Items that may need your review</p></div></div>
          <div className="attention-item"><span className="attention-dot red"></span><div><strong>6 low attendance alerts</strong><small>Below the 75% threshold</small></div><button>Review</button></div>
          <div className="attention-item"><span className="attention-dot amber"></span><div><strong>14 incomplete profiles</strong><small>Missing required details</small></div><button>Review</button></div>
          <div className="attention-item"><span className="attention-dot teal"></span><div><strong>3 new course requests</strong><small>Waiting for approval</small></div><button>Review</button></div>
        </section>
      </div>
    </>
  )
}

function Students() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => students.filter(s => `${s.name} ${s.roll} ${s.email}`.toLowerCase().includes(query.toLowerCase())), [query])
  return (
    <section className="page-section">
      <div className="page-heading"><div><span className="eyebrow dark">STUDENT DIRECTORY</span><h2>Students</h2><p>Manage profiles, enrollment and academic status.</p></div><button className="primary-button compact">＋ Add student</button></div>
      <div className="filter-bar"><label><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search name, roll number or email…" /></label><button>Department <ChevronDown size={15} /></button><button>Status <ChevronDown size={15} /></button></div>
      <div className="panel full-table"><div className="table-scroll"><table><thead><tr><th>Student</th><th>Roll number</th><th>Department</th><th>Semester</th><th>Attendance</th><th>Status</th><th></th></tr></thead><tbody>{filtered.map(s => <tr key={s.id}><td><span className="avatar">{s.name.split(' ').map(n => n[0]).join('')}</span><div><strong>{s.name}</strong><small>{s.email}</small></div></td><td>{s.roll}</td><td>{s.department}</td><td>{s.semester}</td><td><div className="mini-progress"><i style={{ width: `${s.attendance}%` }}></i></div><span>{s.attendance}%</span></td><td><span className={`status ${s.status.toLowerCase()}`}>{s.status}</span></td><td><button className="dots">•••</button></td></tr>)}</tbody></table></div><div className="table-footer"><span>Showing {filtered.length} of 1,248 students</span><div><button disabled>‹</button><button className="selected">1</button><button>2</button><button>3</button><button>›</button></div></div></div>
    </section>
  )
}

function Courses() {
  return (
    <section className="page-section">
      <div className="page-heading"><div><span className="eyebrow dark">ACADEMIC CATALOG</span><h2>Courses</h2><p>Browse and manage courses across departments.</p></div><button className="primary-button compact">＋ Add course</button></div>
      <div className="filter-bar"><label><Search size={18} /><input placeholder="Search course code or title…" /></label><button>Department <ChevronDown size={15} /></button><button>Semester <ChevronDown size={15} /></button></div>
      <div className="course-grid">{courses.map(course => <article className="course-card" key={course.code}><div className="course-banner" style={{ background: course.color }}><span>{course.code}</span><BookOpen size={30} /></div><div className="course-body"><span className="course-dept">{course.department} · Semester {course.semester}</span><h3>{course.title}</h3><p>{course.credits} credits · {course.students} enrolled students</p><div className="course-footer"><span><UsersRound size={16} /> {course.students} students</span><button>View course →</button></div></div></article>)}</div>
    </section>
  )
}

function Attendance() {
  const [present, setPresent] = useState([true, true, false, true, true])
  return (
    <section className="page-section">
      <div className="page-heading"><div><span className="eyebrow dark">DAILY RECORD</span><h2>Attendance</h2><p>Mark and review attendance for each course.</p></div><button className="primary-button compact">Save attendance</button></div>
      <div className="attendance-toolbar"><button><BookOpen size={18} /> CS301 · Data Structures <ChevronDown size={15} /></button><button><CalendarDays size={18} /> 18 December 2026 <ChevronDown size={15} /></button><span>28 enrolled students</span></div>
      <div className="panel full-table"><div className="roster-head"><div><strong>Class roster</strong><span>All students default to present</span></div><button onClick={() => setPresent(present.map(() => true))}>Mark all present</button></div><table><thead><tr><th>Student</th><th>Roll number</th><th>Previous attendance</th><th>Today's status</th></tr></thead><tbody>{students.map((s, i) => <tr key={s.id}><td><span className="avatar">{s.name.split(' ').map(n => n[0]).join('')}</span><div><strong>{s.name}</strong><small>{s.email}</small></div></td><td>{s.roll}</td><td><span className={s.attendance < 75 ? 'low-attendance' : ''}>{s.attendance}%</span></td><td><div className="status-toggle"><button className={present[i] ? 'present' : ''} onClick={() => setPresent(p => p.map((v,j) => j === i ? true : v))}>Present</button><button className={!present[i] ? 'absent' : ''} onClick={() => setPresent(p => p.map((v,j) => j === i ? false : v))}>Absent</button></div></td></tr>)}</tbody></table></div>
    </section>
  )
}

function Marks() {
  return (
    <section className="page-section">
      <div className="page-heading"><div><span className="eyebrow dark">ACADEMIC PERFORMANCE</span><h2>Marks & grades</h2><p>Enter assessment marks and review calculated grades.</p></div><button className="primary-button compact">Save marks</button></div>
      <div className="attendance-toolbar"><button><BookOpen size={18} /> CS301 · Data Structures <ChevronDown size={15} /></button><button>Internal 1 · Max 25 <ChevronDown size={15} /></button><span>Calculated automatically</span></div>
      <div className="panel full-table"><table><thead><tr><th>Student</th><th>Roll number</th><th>Internal 1</th><th>Internal 2</th><th>Assignment</th><th>Final</th><th>Percentage</th><th>Grade</th></tr></thead><tbody>{students.map((s, i) => <tr key={s.id}><td><span className="avatar">{s.name.split(' ').map(n => n[0]).join('')}</span><div><strong>{s.name}</strong><small>{s.email}</small></div></td><td>{s.roll}</td><td><input className="mark-input" defaultValue={[21,19,17,15,24][i]} /></td><td><input className="mark-input" defaultValue={[22,18,20,16,25][i]} /></td><td><input className="mark-input" defaultValue={[19,17,18,14,23][i]} /></td><td><input className="mark-input" defaultValue={[78,72,69,60,92][i]} /></td><td><strong>{[84,76,72,63,94][i]}%</strong></td><td><span className={`grade grade-${i}`}>{[s.grade, 'A', 'B+', 'B', 'O'][i]}</span></td></tr>)}</tbody></table></div>
    </section>
  )
}

function StudentPortal() {
  return (
    <section className="page-section">
      <div className="student-hero"><div><span className="eyebrow">STUDENT PORTAL</span><h2>Welcome back, Asha <span>👋</span></h2><p>Your academic overview for Semester 3.</p></div><div className="student-avatar">AR</div></div>
      <div className="stat-grid"><StatCard icon={BookOpen} label="Enrolled courses" value="5" detail="This semester" tone="purple" /><StatCard icon={ClipboardCheck} label="Attendance" value="92%" detail="Excellent standing" tone="teal" /><StatCard icon={GraduationCap} label="Current grade" value="A+" detail="Course average" tone="pink" /></div>
      <div className="dashboard-grid"><section className="panel student-courses"><div className="panel-head"><div><h3>My courses</h3><p>Courses you are currently enrolled in</p></div></div>{courses.slice(0,3).map(c => <div className="course-list-row" key={c.code}><span className="course-symbol" style={{ background: c.color }}>{c.code.slice(0,2)}</span><div><strong>{c.title}</strong><small>{c.code} · {c.credits} credits</small></div><span className="status active">Enrolled</span></div>)}</section><section className="panel"><div className="panel-head"><div><h3>Attendance summary</h3><p>Current course attendance</p></div></div>{courses.slice(0,3).map((c,i) => <div className="progress-row" key={c.code}><div><span>{c.code}</span><strong>{[92,88,84][i]}%</strong></div><div className="progress"><i style={{ width: `${[92,88,84][i]}%`, background: c.color }}></i></div></div>)}</section></div>
    </section>
  )
}

function App() {
  const [role, setRole] = useState(null)
  const [page, setPage] = useState('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  function login(nextRole) {
    setRole(nextRole)
    setPage(nextRole === 'admin' ? 'dashboard' : 'portal')
  }

  if (!role) return <Login onLogin={login} />

  const titles = {
    dashboard: ['Overview', 'A clear view of your campus today'],
    students: ['Students', 'Manage student profiles and records'],
    courses: ['Courses', 'Manage your academic catalog'],
    attendance: ['Attendance', 'Track attendance and identify risks'],
    marks: ['Marks & grades', 'Enter marks and review performance'],
    portal: ['My campus', 'Your academic overview'],
  }
  const content = {
    dashboard: <Dashboard />,
    students: <Students />,
    courses: <Courses />,
    attendance: <Attendance />,
    marks: <Marks />,
    portal: <StudentPortal />,
  }

  return (
    <div className={`app-shell ${menuOpen ? 'menu-open' : ''}`}>
      <Sidebar page={page} setPage={setPage} role={role} close={() => setMenuOpen(false)} />
      {menuOpen && <button className="sidebar-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu"></button>}
      <div className="app-main">
        <Topbar title={titles[page][0]} subtitle={titles[page][1]} openMenu={() => setMenuOpen(true)} onLogout={() => setRole(null)} />
        <main className="content">{content[page]}</main>
      </div>
    </div>
  )
}

export default App
