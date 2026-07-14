import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NeedHelp from "./pages/NeedHelp";
import BecomeHelper from "./pages/BecomeHelper";
import Login from "./pages/Login";
import Cart from "./pages/Cart";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/need-help" element={<NeedHelp />} />
        <Route path="/become-helper" element={<BecomeHelper />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;