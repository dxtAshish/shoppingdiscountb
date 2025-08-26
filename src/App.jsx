import { useState } from 'react'

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import InstaLogin from './insta'
import ShoppingPage from './shopping';

function App() {
  const [count, setCount] = useState(0)

  return (
     <Router>
      <Routes>
        <Route path="/" element={<InstaLogin />} />
        <Route path="/shopping" element={<ShoppingPage />} />
      </Routes>
    </Router>
  )
}

export default App
