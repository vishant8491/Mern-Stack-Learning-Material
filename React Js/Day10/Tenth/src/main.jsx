import { createRoot } from 'react-dom/client'
import App from './App'
import Parent from './Components/ContextAPIExample/Parent'

createRoot(document.getElementById('root')).render(
  <>
    <Parent/>
  </>
)
