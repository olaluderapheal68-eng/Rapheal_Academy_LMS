import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from '@/context/ThemeContext'
import { AuthProvider } from '@/context/AuthContext'
import { ExamProvider } from '@/context/ExamContext'
import { AssignmentProvider } from '@/context/AssignmentContext'
import { MessageProvider } from '@/context/MessageContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <ExamProvider>
          <AssignmentProvider>
            <MessageProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </MessageProvider>
          </AssignmentProvider>
        </ExamProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
