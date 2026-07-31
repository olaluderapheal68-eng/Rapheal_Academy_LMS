import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from '@/context/ThemeContext'
import { AuthProvider } from '@/context/AuthContext'
import { ExamProvider } from '@/context/ExamContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <ExamProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ExamProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
