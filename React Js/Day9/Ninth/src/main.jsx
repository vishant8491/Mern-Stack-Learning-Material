import { createRoot } from 'react-dom/client'
import UseEffectHookExamples from './components/useEffectHookExamples'
import UseMemoHookExample from './components/UseMemoHookExample'
import Parent from './components/UseCallback/Parent'
// import UseRefHookExample from './components/UseRefHookExample'



createRoot(document.getElementById('root')).render(
  <>
    {/* <UseEffectHookExamples/> */}
    {/* <UseMemoHookExample/> */}
    <Parent/>
    {/* <UseRefHookExample/> */}
  </>
)
