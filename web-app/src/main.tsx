import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { prepareRoute } from './routes.tsx'
import { startClient } from './utils/clientStartup.ts'

// Puppeteer snapshots are not server-rendered React trees. Keep their content
// until the matched page module is ready for an atomic client mount.
void startClient(() => prepareRoute(window.location.pathname), () => {
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
})
