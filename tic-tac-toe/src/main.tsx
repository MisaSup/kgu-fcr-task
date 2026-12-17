import { createRoot } from 'react-dom/client'
import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <MantineProvider theme={{ primaryColor: 'indigo', defaultRadius: 'md' }}>
    <App />
  </MantineProvider>
)
