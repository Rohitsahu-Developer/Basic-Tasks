import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
    {/* <App  a= {5} b= {10} color= "red"/>
    <App a= {15} b= {20} color= "green"/>
    <App a= {25} b= {30} color= "blu"/> */}
  </StrictMode>,
)
