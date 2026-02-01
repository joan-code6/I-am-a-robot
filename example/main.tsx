import React from 'react'
import { createRoot } from 'react-dom/client'
import Demo from './Demo'
import '../src/RobotCaptcha.css'

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')

createRoot(root).render(
  <React.StrictMode>
    <Demo />
  </React.StrictMode>
)
