
import './App.css'
import { Outlet } from 'react-router'
import Galery from './pages/galeria-music/Galery.jsx'
import { Header } from './components/header/Header.jsx'

function App() {

  return (

    <>

      <Header />
      <Galery />

     
    </>
  )
}

export default App
