import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Services from './components/Services'
import Consult from './components/Consult'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      
      <main className="main-content">
        <section id="home"><Home /></section>
        <section id="about"><About /></section>
        <section id="services"><Services /></section>
        <section id="consult"><Consult /></section>
      </main>
      <Footer />
    </>
  )
}

export default App