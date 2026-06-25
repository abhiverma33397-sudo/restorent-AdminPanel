import React, { useState } from "react";
import { FaClock, FaCheckCircle, FaUtensils, FaChair } from "react-icons/fa";

const Orders = () => {
  const [orders, setOrders] = useState([
    {
      id: "#ORD001",
      table: "T-01",
      items: "Paneer Pizza x2",
      status: "Preparing",
      time: "10 min ago",
    },
    {
      id: "#ORD002",
      table: "T-05",
      items: "Veg Burger x1",
      status: "Ready",
      time: "15 min ago",
    },
    {
      id: "#ORD003",
      table: "T-09",
      items: "Veg Momos x3",
      status: "Pending",
      time: "2 min ago",
    },
    {
      id: "#ORD004",
      table: "T-12",
      items: "Shahi Paneer x1",
      status: "Completed",
      time: "25 min ago",
    },
  ]);

  const handleStatusChange = (id, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order,
      ),
    );
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Preparing":
        return "bg-blue-100 text-blue-700";

      case "Ready":
        return "bg-purple-100 text-purple-700";

      case "Completed":
        return "bg-green-100 text-green-700";

      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] px-6 pt-32 pb-10">
      {/* Heading */}
      <div className="mb-10">
        <h1 className="text-4xl font-black text-gray-900">Orders Management</h1>

        <p className="text-gray-500 mt-2">
          Monitor and manage restaurant orders.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Pending</p>
              <h2 className="text-3xl font-black">
                {orders.filter((o) => o.status === "Pending").length}
              </h2>
            </div>

            <FaClock className="text-3xl text-yellow-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Preparing</p>
              <h2 className="text-3xl font-black">
                {orders.filter((o) => o.status === "Preparing").length}
              </h2>
            </div>

            <FaUtensils className="text-3xl text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Ready</p>
              <h2 className="text-3xl font-black">
                {orders.filter((o) => o.status === "Ready").length}
              </h2>
            </div>

            <FaChair className="text-3xl text-purple-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Completed</p>
              <h2 className="text-3xl font-black">
                {orders.filter((o) => o.status === "Completed").length}
              </h2>
            </div>

            <FaCheckCircle className="text-3xl text-green-500" />
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-x-auto">
        <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-4">Order ID</th>
              <th className="text-left py-4">Table</th>
              <th className="text-left py-4">Items</th>
              <th className="text-left py-4">Status</th>
              <th className="text-left py-4">Time</th>
              <th className="text-left py-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b last:border-none">
                <td className="py-5 font-semibold">{order.id}</td>

                <td>{order.table}</td>

                <td>{order.items}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(
                      order.status,
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>

                <td>{order.time}</td>

                <td>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                    className="border rounded-lg px-3 py-2"
                  >
                    <option value="Pending">Pending</option>

                    <option value="Preparing">Preparing</option>

                    <option value="Ready">Ready</option>

                    <option value="Completed">Completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
