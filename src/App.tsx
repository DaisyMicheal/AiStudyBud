import { Route, Routes } from 'react-router-dom'

import Home from './Pages/LandingPage/Home'
import Login from './Pages/Auth/Login'
import ResetPassword from './Pages/Auth/ResetPassword'
import Signup from './Pages/Auth/Signup'
import DashboardHome from './Pages/Dashboard/Home'
import SetupProfile from './Pages/Profile/SetupProfile'


export default function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path='login' element={<Login />} />
      <Route path='signup' element={<Signup />} />
      <Route path='reset-password' element={<ResetPassword />} />
      <Route path='profile/setup' element={<SetupProfile />} />
      <Route path='dashboard' element={<DashboardHome />} />
    </Routes>
  )
}
