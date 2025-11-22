import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import html2pdf from "html2pdf.js";

import logo from "../assets/VIS-LOGO.png";
import download from "../assets/download_icon.png";
import printIcon from "../assets/print_icon.png";

export default function PayslipView() {
  const [info, setInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("payslip-data"));
    setInfo(saved);
  }, []);

  if (!info) return <p className="text-center mt-10">Loading...</p>;

  // PDF Download Function
  const handleDownload = () => {
    const element = document.getElementById("payslip-card");

    const opt = {
      margin: 0,
      filename: "Payslip.pdf",
      html2canvas: { scale: 4, useCORS: true },
      jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["avoid-all"] },
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="min-h-screen bg-white font-fredoka">

      {/* HEADER (hidden on print) */}
      <header className="w-full bg-white border-b print:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-6">
          <div className="flex flex-col items-start gap-4">
            <h1 className="text-xl md:text-2xl font-bold text-[#2D1E64]">
              VETRI IT SYSTEMS
            </h1>
            <p className="text-sm text-gray-500 -mt-1">-Employee Payslip-</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/payslipform")}
              className="text-purple-700 font-medium"
            >
              Generate Payslip
            </button>

            <button
              onClick={() => navigate("/")}
              className="bg-[#1e0d69] text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* TITLE BAR */}
      <section className="bg-[#F2FBEF] py-6 print:hidden">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-lg md:text-xl font-semibold">EMPLOYEE PAYSLIP</h2>

          {/* PRINT + DOWNLOAD BUTTONS */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6">
            {/* PRINT */}
            <button
              onClick={() => window.print()}
              className="border px-5 py-2 rounded flex items-center gap-2 text-sm bg-white hover:bg-gray-100 duration-200"
            >
              <img src={printIcon} alt="print" className="w-5 h-5" />
              Print Slip
            </button>

            {/* DOWNLOAD */}
            <button
              onClick={handleDownload}
              className="bg-[#1e0d69] text-white px-5 py-2 rounded flex items-center gap-2 text-sm hover:bg-[#150a4f] duration-200"
            >
              <img src={download} alt="download" className="w-5 h-5" />
              Download Slip
            </button>
          </div>
        </div>
      </section>

      {/* PAYSLIP CARD */}
      <div className="max-w-7xl mx-auto p-6 print:p-0">
        <div
          id="payslip-card"
          className="
            bg-white rounded-lg border shadow-sm p-6 mx-auto
            max-w-[1000px]
            print:shadow-none print:border-none 
            print:m-0 print:p-0 print:w-full
          "
        >

          {/* TOP SECTION */}
          <div className="flex flex-col md:flex-row md:justify-between gap-4">
            <div className="flex items-start gap-4">
              <img src={logo} alt="company" className="w-16 h-16" />

              <div>
                <h3 className="font-bold text-base">VETRI IT SYSTEMS PVT LTD.,</h3>
                <p className="text-sm">Shanthi complex, Second floor,</p>
                <p className="text-sm">Surandai, Tenkasi - 627 859</p>
                <p className="text-sm">India</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-gray-500">Employee Statement</p>
              <p className="font-bold text-base">{info.monthLabel}</p>
            </div>
          </div>

          <hr className="my-5" />

          {/* BODY GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* EMPLOYEE DETAILS */}
            <div className="text-sm">
              <h4 className="font-bold mb-3 text-[#2D1E64]">Employee Statement</h4>
              <p><strong>Employee Name :</strong> {info.employeeName}</p>
              <p><strong>Employee ID :</strong> {info.employeeId}</p>
              <p><strong>Pay Period :</strong> {info.payPeriod}</p>
              <p><strong>Paid Days :</strong> {info.paidDays}</p>
              <p><strong>Loss of Pay Days :</strong> {info.lop}</p>
              <p><strong>Payment Date :</strong> {info.paymentDate}</p>
            </div>

            {/* EARNINGS + DEDUCTIONS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* EARNINGS CARD */}
              <div className="border rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="bg-[#F2FBEF] px-4 py-2 font-semibold text-sm">Earnings</div>

                  <div className="px-4 py-3 text-sm space-y-3">
                    <div className="flex justify-between">
                      <span>Basic</span> <span>₹ {info.basic}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Incentive</span> <span>₹ {info.incentive}</span>
                    </div>
                  </div>
                </div>

                {/* FIXED BOTTOM BAR */}
                <div className="bg-[#1e0d69] text-white px-4 py-2 flex justify-between items-center whitespace-nowrap">
                  <span>Gross Earnings</span>
                  <span>₹ {info.grossEarnings}</span>
                </div>
              </div>

              {/* DEDUCTIONS CARD */}
              <div className="border rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="bg-[#F2FBEF] px-4 py-2 font-semibold text-sm">Deduction</div>

                  <div className="px-4 py-3 text-sm space-y-3">
                    <div className="flex justify-between">
                      <span>Income Tax</span> <span>₹ {info.incomeTax}</span>
                    </div>
                  </div>
                </div>

                {/* FIXED BOTTOM BAR */}
                <div className="bg-[#1e0d69] text-white px-4 py-2 flex justify-between items-center whitespace-nowrap">
                  <span>Total Deduction</span>
                  <span>₹ {info.totalDeductions}</span>
                </div>
              </div>

            </div>
          </div>

          {/* NET PAY */}
          <div className="mt-6 bg-[#F2FBEF] p-4 rounded-lg flex justify-between items-center">
            <div>
              <p className="text-sm font-semibold">TOTAL NET PAYABLE</p>
              <p className="text-xs text-gray-600">
                Gross Earnings - Total Deduction
              </p>
            </div>

            <div className="bg-[#1e0d69] text-white px-4 py-2 rounded font-semibold">
              ₹ {info.netPay}
            </div>
          </div>

          <p className="text-center text-xs text-gray-700 mt-3">
            Amount in words : Indian Rupee {info.netPay} Only
          </p>

          {/* SIGNATURES */}
          <div className="mt-8">
            <h4 className="text-center text-xs font-semibold tracking-wide">
              ACKNOWLEDGED BY,
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-sm mt-6">
              <div className="text-center">
                <hr className="border-gray-400 w-4/5 mx-auto mb-2" />
                <p className="font-semibold">{info.employeeName}</p>
                <p className="text-gray-600 text-xs">
                  Employee, VETRI IT SYSTEMS PVT LTD.,
                </p>
              </div>

              <div className="text-center">
                <hr className="border-gray-400 w-4/5 mx-auto mb-2" />
                <p className="font-semibold">AUTHORISED NAME</p>
                <p className="text-gray-600 text-xs">
                  Managing Director, VETRI IT SYSTEMS PVT LTD.,
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
