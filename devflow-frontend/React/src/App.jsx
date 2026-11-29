
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Issues from './pages/Issues'
import Kanban from './pages/Kanban'
import Sprints from './pages/Sprints'
import Settings from './pages/Settings'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './routes/ProtectedRoute'
import ProjectFiles from './pages/ProjectFiles'

import './App.css'

// Layout for authenticated pages
function MainLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        {children}
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected pages */}
        <Route element={<ProtectedRoute />}>

          <Route
            path="/"
            element={<MainLayout><Dashboard /></MainLayout>}
          />

          <Route
            path="/projects"
            element={<MainLayout><Projects /></MainLayout>}
          />

          {/* Project Details page */}
          <Route
            path="/projects/:projectId"
            element={<MainLayout><ProjectDetails /></MainLayout>}
          />

          {/* Project Files page */}
          <Route
            path="/projects/:projectId/files"
            element={<MainLayout><ProjectFiles /></MainLayout>}
          />

          <Route
            path="/issues"
            element={<MainLayout><Issues /></MainLayout>}
          />

          <Route
            path="/kanban"
            element={<MainLayout><Kanban /></MainLayout>}
          />

          <Route
            path="/sprints"
            element={<MainLayout><Sprints /></MainLayout>}
          />

          <Route
            path="/settings"
            element={<MainLayout><Settings /></MainLayout>}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
