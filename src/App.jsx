import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import PayslipForm from "./pages/PayslipForm";
import PayslipView from "./pages/PayslipView";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/payslipform" element={<PayslipForm />} />
        <Route path="/payslip" element={<PayslipView />} />
      </Routes>
    </BrowserRouter>
  );
}

