import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/inter'
import '@fontsource-variable/inter-tight'
import './styles/globals.css'
import { loadContent } from './content/live'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// Content first: the app's modules read it as they load.
await loadContent()
const { default: App } = await import('./App')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
