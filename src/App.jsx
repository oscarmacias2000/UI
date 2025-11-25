import './App.css'
import FormSignIn from './formSignIn.jsx'
import {Routes,Route} from 'react-router'

function App() {
  return (
    <>
      <body className="background-gray-900 text-white min-h-screen flex flex-col">
           
      </body>
      <Routes>
          <Route path='/' element={<FormSignIn/>}/>
      </Routes>
    </>
  )
}

export default App
