import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/VIS-LOGO.png";

function formatINR(value) {
  if (!value && value !== 0) return "₹ 0";
  const n = Number(value) || 0;
  return "₹ " + n.toLocaleString("en-IN");
}

export default function PayslipForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    employeeName: "Employee Name",
    employeeId: "EMP001",
    paidDays: 30,
    lop: 0,
    payPeriod: "01 Oct 2025 - 31 Oct 2025",
    paymentDate: "31 Oct 2025",
    monthLabel: "OCTOBER 2025",
    basic: 15000,
    incentive: 1000,
    incomeTax: 500,
  });

  const [errors, setErrors] = useState({});

  const grossEarnings = useMemo(() => {
    return (Number(form.basic) || 0) + (Number(form.incentive) || 0);
  }, [form.basic, form.incentive]);

  const totalDeductions = useMemo(() => {
    return Number(form.incomeTax) || 0;
  }, [form.incomeTax]);

  const netPay = useMemo(
    () => grossEarnings - totalDeductions,
    [grossEarnings, totalDeductions]
  );

  const handleChange = (key) => (e) => {
    setForm((s) => ({ ...s, [key]: e.target.value }));
    setErrors((s) => ({ ...s, [key]: false }));
  };

  const handleNumberChange = (key) => (e) => {
    const v = e.target.value;
    if (v === "" || /^-?\d*\.?\d*$/.test(v)) {
      setForm((s) => ({ ...s, [key]: v }));
      setErrors((s) => ({ ...s, [key]: false }));
    }
  };

  const handleGenerate = () => {
    const newErrors = {};

    Object.keys(form).forEach((key) => {
      if (form[key] === "" || form[key] === null) {
        newErrors[key] = true;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert("Please fill all required fields!");
      return;
    }

    const payload = {
      ...form,
      grossEarnings,
      totalDeductions,
      netPay,
    };

    localStorage.setItem("payslip-data", JSON.stringify(payload));
    navigate("/payslip");
  };

  return (
    <div className="min-h-screen bg-white font-fredoka">

      {/* NAVBAR */}
      <header className="w-full bg-white border-b">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-6">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#2D1E64]">
              VETRI IT SYSTEMS
            </h1>
            <p className="text-sm text-gray-500 -mt-1">-Employee Payslip-</p>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-purple-700 font-medium">Generate Payslip</button>
            <button
              onClick={() => navigate("/")}
              className="bg-[#1e0d69] text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* TITLE */}
      <section className="bg-[#F2FBEF] py-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-lg md:text-xl font-semibold">
            EMPLOYEE PAYSLIP GENERATOR
          </h2>
        </div>
      </section>

      {/* FORM CARD */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-lg border shadow-sm p-6">

          {/* TOP BLOCK */}
          <div className="flex flex-col md:flex-row md:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full border flex items-center justify-center">
                <img src={logo} alt="company" className="w-full h-full" />
              </div>

              <div>
                <h3 className="font-bold">VETRI IT SYSTEMS PVT LTD.,</h3>
                <p className="text-sm text-gray-600">Shanthi complex, Second floor,</p>
                <p className="text-sm text-gray-600">Surandai, Tenkasi</p>
                <p className="text-sm text-gray-600">India</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-gray-500">Payslip for the Month</p>
              <p className="font-bold">{form.monthLabel}</p>
            </div>
          </div>

          <hr className="my-5" />

          {/* EMPLOYEE PAY SUMMARY */}
          <h4 className="text-sm text-[#4A2CCB] font-semibold mb-3">
            Employee Pay Summary <span className="text-red-500">*</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* LEFT SIDE */}
            <div className="space-y-3">

              {/** Employee Name */}
              <div className="flex items-center gap-3">
                <label className="w-36 text-sm">Employee Name</label>
                <input
                  required
                  value={form.employeeName}
                  onChange={handleChange("employeeName")}
                  className={`flex-1 border rounded px-3 py-2 text-sm ${
                    errors.employeeName ? "border-red-500" : "border-gray-300"
                  }`}
                />
              </div>

              {/** Employee ID */}
              <div className="flex items-center gap-3">
                <label className="w-36 text-sm">Employee ID</label>
                <input
                  required
                  value={form.employeeId}
                  onChange={handleChange("employeeId")}
                  className={`flex-1 border rounded px-3 py-2 text-sm ${
                    errors.employeeId ? "border-red-500" : "border-gray-300"
                  }`}
                />
              </div>

              {/** Pay Period */}
              <div className="flex items-center gap-3">
                <label className="w-36 text-sm">Pay Period</label>
                <input
                  required
                  value={form.payPeriod}
                  onChange={handleChange("payPeriod")}
                  className={`flex-1 border rounded px-3 py-2 text-sm ${
                    errors.payPeriod ? "border-red-500" : "border-gray-300"
                  }`}
                />
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-3">

              {/** Paid Days */}
              <div className="flex items-center gap-3">
                <label className="w-36 text-sm">Paid Days</label>
                <input
                  required
                  value={form.paidDays}
                  onChange={handleNumberChange("paidDays")}
                  className={`flex-1 border rounded px-3 py-2 text-sm ${
                    errors.paidDays ? "border-red-500" : "border-gray-300"
                  }`}
                />
              </div>

              {/** LOP */}
              <div className="flex items-center gap-3">
                <label className="w-36 text-sm">Loss of Pay Days</label>
                <input
                  required
                  value={form.lop}
                  onChange={handleNumberChange("lop")}
                  className={`flex-1 border rounded px-3 py-2 text-sm ${
                    errors.lop ? "border-red-500" : "border-gray-300"
                  }`}
                />
              </div>

              {/** Payment Date */}
              <div className="flex items-center gap-3">
                <label className="w-36 text-sm">Payment Date</label>
                <input
                  required
                  value={form.paymentDate}
                  onChange={handleChange("paymentDate")}
                  className={`flex-1 border rounded px-3 py-2 text-sm ${
                    errors.paymentDate ? "border-red-500" : "border-gray-300"
                  }`}
                />
              </div>

            </div>
          </div>

          {/* INCOME DETAILS */}
          <div className="mt-6">
            <h4 className="text-sm text-[#4A2CCB] font-semibold mb-3">
              Income Details <span className="text-red-500">*</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* EARNINGS */}
              <div className="border rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="bg-[#F2FBEF] px-4 py-2 text-sm font-semibold">
                    Earnings
                  </div>

                  <div className="px-4 pt-3 space-y-3">

                    {/** Basic */}
                    <div className="flex justify-between">
                      <div className="text-sm">Basic</div>
                      <input
                        required
                        value={form.basic}
                        onChange={handleNumberChange("basic")}
                        className={`w-32 text-right border rounded px-2 py-1 text-sm ${
                          errors.basic ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                    </div>

                    {/** Incentive */}
                    <div className="flex justify-between">
                      <div className="text-sm">Incentive</div>
                      <input
                        required
                        value={form.incentive}
                        onChange={handleNumberChange("incentive")}
                        className={`w-32 text-right border rounded px-2 py-1 text-sm ${
                          errors.incentive ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                    </div>

                  </div>
                </div>

                {/* FIXED BOTTOM */}
                <div className="bg-[#1e0d69] text-white mt-5 px-3 py-2 flex items-center justify-between">
                  <span className="text-sm font-semibold">Gross Earnings</span>
                  <span className="font-semibold">{formatINR(grossEarnings)}</span>
                </div>
              </div>

              {/* DEDUCTIONS */}
              <div className="border rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="bg-[#F2FBEF] px-4 py-2 text-sm font-semibold">
                    Deduction
                  </div>

                  <div className="px-4 pt-3 space-y-3">

                    {/** Income Tax */}
                    <div className="flex justify-between">
                      <div className="text-sm">Income Tax</div>
                      <input
                        required
                        value={form.incomeTax}
                        onChange={handleNumberChange("incomeTax")}
                        className={`w-32 text-right border rounded px-2 py-1 text-sm ${
                          errors.incomeTax ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                    </div>

                  </div>
                </div>

                {/* FIXED BOTTOM */}
                <div className="bg-[#1e0d69] text-white px-3 py-2 flex items-center justify-between">
                  <span className="text-sm font-semibold">Total Deduction</span>
                  <span className="font-semibold">{formatINR(totalDeductions)}</span>
                </div>
              </div>

            </div>
          </div>

          {/* NET PAY */}
          <div className="mt-6 bg-[#F2FBEF] rounded-lg p-4 flex justify-between items-center">
            <div>
              <p className="text-sm font-semibold">TOTAL NET PAYABLE</p>
              <p className="text-xs text-gray-600">Gross Earnings - Total Deduction</p>
            </div>

            <div className="bg-white rounded-md px-4 py-2 shadow font-semibold">
              {formatINR(netPay)}
            </div>
          </div>

          <p className="text-center text-xs text-gray-700 mt-3">
            Amount in words : Indian Rupee {Number(netPay || 0).toLocaleString("en-IN")} Only
          </p>

          {/* GENERATE BUTTON */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleGenerate}
              className="bg-[#1e0d69] text-white px-6 py-3 rounded-full text-sm md:text-base"
            >
              Generate Payslip
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}
