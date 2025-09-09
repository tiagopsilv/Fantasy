import React from 'react'
import ReactDOM from 'react-dom/client'

// importe seu CSS global (ajuste o caminho se necessário)
import './styles/globals.css'

// importe o App que já está na raiz
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
