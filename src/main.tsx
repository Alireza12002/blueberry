import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import GamePage from './pages/gamePage.tsx'
import HomePage from './pages/homePage.tsx'
import Pregame from './pages/pregame.tsx'
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router";



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/blueberry/" element={<HomePage />} />
      <Route path='/blueberry/pre-game/:senario' element={<Pregame />} />
      <Route path='/blueberry/game' element={<GamePage />} />
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
