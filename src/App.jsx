import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {
  
  return (
  <> 
   <Header />

  <section>
    <h2 id="exemplo-h2">Seção de Listas</h2>

    <h3>Lista não ordenada</h3>
    <ul id="ul">
      <li>feijão</li>
      <li>com farinha</li>
      <li>?</li>
    </ul>

     <h3>Lista ordenada</h3>
    <ol>
      <li>ha?</li>
      <li>quem vai ta lá?</li>
      <li>O MEU CRUSH?</li>
    </ol>
  </section>

<Footer />
 
  </>

  )
}

export default App
