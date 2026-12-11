import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { OfertaPage } from './pages/OfertaPage.tsx'

const isOfertaPage = window.location.pathname.replace(/\/+$/, '') === '/oferta'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isOfertaPage ? <OfertaPage /> : <App />}
  </StrictMode>,
)
