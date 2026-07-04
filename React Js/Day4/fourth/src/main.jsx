import { createRoot } from 'react-dom/client'
// import CSSExamples from './Components/CSSExamples'
import "./assets/css/index.css"
import ImagesExample from './ImagesExample';
// import Parent from './Components/SendDataCP/Parent'
// import Parent from './Components/SendDataPC/Parent'

createRoot(document.getElementById('root')).render(
    // <Parent />
    // <Parent />
    <ImagesExample />
    // <CSSExamples />
)
