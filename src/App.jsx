import { BrowserRouter, Routes, Route } from "react-router-dom"

import MainLayout from "./layouts/MainLayout"

import Home from "./pages/Home"
import Pricing from "./pages/Pricing"
import PayBill from "./pages/PayBill"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>

          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/pay" element={<PayBill />} />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App