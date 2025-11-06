import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import{BrowserRouter, Routes, Route } from "react-router";
import Online from "./pages/Online";
import Home from "./pages/Home";
import Member from "./pages/Member";
import Users from "./pages/User";
import Membershiptype from "./pages/Membershiptype";
import Payment from './pages/Payment';

function App() {
  return (
    <>
     <div className='App-content'> 
     <BrowserRouter>
      <Navigation />
     <Routes>
        <Route path= "/" element={<Home />} />
        <Route path ="/online" element={<Online />} />
         <Route path ="/member" element={<Member />} />
        <Route path ="/users" element={<Users />} />
        <Route path ="/membershiptype" element={<Membershiptype />} />
        <Route path ="/payment" element={<Payment />} />
     </Routes>
     </BrowserRouter>
     </div>
    </>
  );
}

export default App;
