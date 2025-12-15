import React from 'react'
import Calculator from './Calculator'
import './styles/App.css'
import './styles/Themes.css'
function App() {
  return (
    <div className='App'>
      <header className='app-header'>
        <h1 className='app-tittle'>Loan Calculator & Tracker</h1>
        <p className='app-subtitle'>Calculate your loan payment and track your progess</p>
      </header>
      <main>
        <Calculator/>
      </main>
    </div>
  )
}

export default App
