import { Routes, Route, Navigate } from 'react-router-dom'
import Login           from './pages/Login'
import TeamDashboard   from './pages/team/TeamDashboard'
import Talents         from './pages/team/Talents'
import CreatorDashboard from './pages/creator/CreatorDashboard'

function Soon({ title }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center h-screen bg-s0 gap-2">
      <p className="text-2xs text-t3 uppercase tracking-widest">Kommt bald</p>
      <p className="text-lg font-semibold text-t1">{title}</p>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/"                    element={<Login />} />
      <Route path="/team"                element={<TeamDashboard />} />
      <Route path="/team/talents"        element={<Talents />} />
      <Route path="/team/trends"         element={<Soon title="Trend Radar" />} />
      <Route path="/team/ideas"          element={<Soon title="Content-Ideen" />} />
      <Route path="/team/calendar"       element={<Soon title="Kalender" />} />
      <Route path="/team/deals"          element={<Soon title="Brand Deals" />} />
      <Route path="/team/outreach"       element={<Soon title="Outreach" />} />
      <Route path="/team/performance"    element={<Soon title="Performance" />} />
      <Route path="/team/revenue"        element={<Soon title="Einnahmen" />} />
      <Route path="/creator"             element={<CreatorDashboard />} />
      <Route path="/creator/trends"      element={<Soon title="Meine Trends" />} />
      <Route path="/creator/ideas"       element={<Soon title="Content-Ideen" />} />
      <Route path="/creator/calendar"    element={<Soon title="Kalender" />} />
      <Route path="/creator/deals"       element={<Soon title="Brand Deals" />} />
      <Route path="/creator/performance" element={<Soon title="Performance" />} />
      <Route path="*"                    element={<Navigate to="/" />} />
    </Routes>
  )
}
