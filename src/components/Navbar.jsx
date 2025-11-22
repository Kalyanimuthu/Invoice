
import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
  return (
    <header className="w-full bg-white border-b">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-6">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#2D1E64]">
              VETRI IT SYSTEMS
            </h1>
            <p className="text-sm text-gray-500 -mt-1">-Employee Payslip-</p>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => navigate("/payslipform")}
                className="text-purple-700 font-medium">Generate Payslip</button>
            <button
              onClick={() => navigate("/")}
              className="bg-[#1e0d69] text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
  );
}
