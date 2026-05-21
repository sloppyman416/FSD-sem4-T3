import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Hi from './My.jsx'
//instead of My you can use anyting(here Hi)
import Form from './Form.jsx'
import H from './HelloL2.jsx'
import A from './Arraymap.jsx'
import I from './Image.jsx'
import AF from './Arrayfilter.jsx'
import MAF from './MapAndFilter.jsx'
import App1 from './App1.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Hi />
    <Form />
    <H />
    <A />
    <I />
    <AF />
    <MAF />
    <App1/>
  </StrictMode>
)
