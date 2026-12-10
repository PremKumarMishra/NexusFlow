import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthContext from './context/AuthContext.jsx'
import NetworkContext from './context/NetworkContext.jsx'
import ModalContext from './context/ModalContext.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthContext>
            <NetworkContext>
                <ModalContext>
                    <App />
                </ModalContext>
            </NetworkContext>
        </AuthContext>
    </StrictMode>,
)
