import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import {Signin} from "./pages/Signin"
import{Signup} from "./pages/Signup"
import{Dashboard} from "./pages/Dashboard"
import{SendMoney} from "./pages/SendMoney"
import{PaytmFrontPage} from "./pages/FrontPage"
import { FailedTransaction } from './pages/FailedTransactions'
import{PaymentSuccess } from "./pages/Success"
function App() {
 

  return (
   <div>
    <BrowserRouter>
    <Routes>
      <Route path="/signup" element={<Signup/>}></Route>
      <Route path="/signin" element={<Signin/>}></Route>
      <Route path="/dashboard" element={<Dashboard/>}></Route>
      <Route path="/send" element={<SendMoney/>}> </Route>
      <Route path="/" element={<PaytmFrontPage/>}></Route>
      <Route path="/failedtran" element={<FailedTransaction/>}></Route>
      <Route path="/success" element={<PaymentSuccess/>}></Route>
    </Routes>
    </BrowserRouter> </div>
  )
}

export default App
