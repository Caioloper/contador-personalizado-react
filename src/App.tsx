import React, { useState } from 'react'
import './App.css'

function App() {
  const [contador, setContador] = useState(0)
  const [inicioContador, setInicioContador] = useState(0)
  const [fimContador, setFimContador] = useState(5)

  const incrementar = () => {
    if (contador < fimContador) {
      if(contador == 0 || contador < inicioContador){
        setContador(inicioContador + 1)
      }
      else{
        setContador(prev => prev + 1)
      }
    }
    else {
      alert("Valor máximo atingido!")
    }
  }

  const decrementar = () => {
    if (contador > inicioContador) {
      if(contador > fimContador){
        setContador(fimContador - 1)
      }
      else{
        setContador(prev => prev - 1)
      }
    }
    else {
      alert("Valor mínimo atingido!")
    }
  }

  const resetar = () => {
    setContador(0)
  }

  return (
    <>
      <h1>Contador: {contador}</h1>

      <div className='container-num-config'>
        <div>
          <p>Inicio contador</p>
          <input
            type="text"
            value={inicioContador}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInicioContador(Number(e.target.value))} />
        </div>

        <div>
          <p>Fim contador</p>
          <input
            type="text"
            value={fimContador}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFimContador(Number(e.target.value))} />
        </div>
      </div>
      
      <div className='container-acoes-contador'>
        <button onClick={incrementar}>Adicionar</button>
        <button onClick={decrementar}>Remover</button>
        <button onClick={resetar}>Resetar</button>
      </div>
    </>
  )
}

export default App
