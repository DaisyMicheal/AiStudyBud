import { Route, Routes } from 'react-router-dom'

import Home from './Pages/LandingPage/Home'
import Container from './components/layout /Container'


export default function App() {
  return (
    <Container >
      <Routes>
        <Route index element={<Home />} />

      </Routes>
    </Container>
  )
}
