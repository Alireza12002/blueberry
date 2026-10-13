import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import GamePage from './pages/gamePage.tsx'
import HomePage from './pages/homePage.tsx'
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router";



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path='/game' element={<GamePage />} />
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
