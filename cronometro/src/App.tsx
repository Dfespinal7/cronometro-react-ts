

import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Cronometro from './components/Cronometro'


function App() {
  

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Cronometro></Cronometro>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
