import Paragrafo from './components/paragrafo/paragrafo'
import './App.css'
import Button from './components/button/button'
import { useState, useEffect } from 'react'


const cores = ['blue','orange','red','green','purple', 'pink', 'brown', 'gray']

const defineCor = (cores) => {
    const indice = Math.floor(Math.random() * cores.length)
    return cores[indice]
}

const mostraLabel = (label) => {
  alert(`A label do botão é: ${label}`)
}

function App() {

  const [cor, setCor] = useState(defineCor(cores))
  useEffect(() => {
    const interval = setInterval(() => {
        setCor(defineCor(cores))
      }, 2000)
      return () => clearInterval(interval)
  }, [])

  return (
    <div>
      <Paragrafo color={cor} caixa='uppercase' content={'Eu sou a melhor desenvolvedora do mundo!'} />
      <Button label='BAIXAR CV' mostrarLabel={mostraLabel} />
    </div>
  )
}

export default App
