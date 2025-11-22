import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow p-4 flex justify-between items-center">

      {/* Logo */}
      <div className="flex items-center gap-2">
        
        <div>
          <h1 className="font-bold text-lg text-purple-900">VETRI IT SYSTEMS</h1>
          <p className="text-xs text-gray-500 -mt-1">-Employee Payslip-</p>
        </div>
      </div>

      {/* Menu */}
      <div className="flex items-center gap-6">
        <Link to="/generate" className="text-purple-700 font-medium">
          Generate Payslip
        </Link>

        <button className="bg-purple-700 text-white px-4 py-2 rounded-lg">
          Logout
        </button>
      </div>
    </nav>
  );
}
