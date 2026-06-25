
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFileInvoiceDollar,
  FaMoneyBillWave,
  FaCheckCircle,
  FaCreditCard,
  FaPrint,
} from "react-icons/fa";

const Billing = () => {
  const navigate = useNavigate();

  const [table, setTable] = useState("");
  const [amount, setAmount] = useState("");
  const [payment, setPayment] = useState("Cash");

  const [bills, setBills] = useState([
    {
      id: "BILL-001",
      table: "T-01",
      total: 850,
      payment: "Cash",
      status: "Paid",
      time: "12:30 PM",
    },
    {
      id: "BILL-002",
      table: "T-05",
      total: 420,
      payment: "UPI",
      status: "Pending",
      time: "01:15 PM",
    },
  ]);

  
  const generateBill = () => {
    if (!table || !amount) return alert("Fill all fields");

    const newBill = {
      id: `BILL-${Date.now().toString().slice(-4)}`,
      table,
      total: Number(amount),
      payment,
      status: "Pending",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setBills((prev) => [newBill, ...prev]);

    setTable("");
    setAmount("");
    setPayment("Cash");
  };

  
  const updateStatus = (id, status) => {
    setBills((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };


  const handlePrint = (bill) => {
    navigate("/admin/bill-print", { state: bill });
  };

  const totalRevenue = bills
    .filter((b) => b.status === "Paid")
    .reduce((sum, b) => sum + b.total, 0);

  return (
    <div className="min-h-screen bg-[#f8fafc] px-6 pt-32 pb-10">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-black text-gray-900">
          Billing Management
        </h1>
        <p className="text-gray-500 mt-2">
          Generate and manage restaurant bills
        </p>
      </div>

      {/* Generate Bill */}
      <div className="bg-white p-6 rounded-3xl shadow-sm mb-8">
        <div className="grid md:grid-cols-4 gap-4">

          <input
            value={table}
            onChange={(e) => setTable(e.target.value)}
            placeholder="Table No"
            className="border p-3 rounded-xl outline-none"
          />

          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            type="number"
            className="border p-3 rounded-xl outline-none"
          />

          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="border p-3 rounded-xl"
          >
            <option>Cash</option>
            <option>UPI</option>
            <option>Card</option>
          </select>

          <button
            onClick={generateBill}
            className="bg-black text-white rounded-xl hover:bg-gray-800"
          >
            Generate Bill
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <FaFileInvoiceDollar className="text-blue-500 text-3xl" />
          <p>Total Bills</p>
          <h2 className="text-2xl font-bold">{bills.length}</h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <FaMoneyBillWave className="text-green-500 text-3xl" />
          <p>Revenue</p>
          <h2 className="text-2xl font-bold">₹{totalRevenue}</h2>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white p-6 rounded-3xl shadow-sm overflow-x-auto">
        <table className="w-full">

          <thead>
            <tr className="border-b text-left">
              <th>Bill</th>
              <th>Table</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {bills.map((bill) => (
              <tr key={bill.id} className="border-b">

                <td className="py-4 font-bold">{bill.id}</td>
                <td>{bill.table}</td>
                <td>₹{bill.total}</td>

                <td>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    bill.status === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {bill.status}
                  </span>
                </td>

                <td className="flex gap-2 py-3">

                  <select
                    value={bill.status}
                    onChange={(e) =>
                      updateStatus(bill.id, e.target.value)
                    }
                    className="border p-2 rounded-lg"
                  >
                    <option>Pending</option>
                    <option>Paid</option>
                  </select>

                  <button
                    onClick={() => handlePrint(bill)}
                    className="bg-black text-white px-3 py-2 rounded-lg flex items-center gap-2"
                  >
                    <FaPrint />
                    Print
                  </button>

                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default Billing;