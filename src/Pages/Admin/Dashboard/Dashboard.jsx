import React from "react";
import { FaClipboardList, FaChair, FaClock, FaUtensils } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/");
  };
  const stats = [
    {
      title: "Total Orders",
      value: "128",
      icon: <FaClipboardList />,
    },
    {
      title: "Pending Orders",
      value: "12",
      icon: <FaClock />,
    },
    {
      title: "Active Tables",
      value: "18",
      icon: <FaChair />,
    },
    {
      title: "Menu Items",
      value: "45",
      icon: <FaUtensils />,
    },
  ];

  const recentOrders = [
    {
      table: "T-01",
      items: "Paneer Pizza x2",
      status: "Preparing",
    },
    {
      table: "T-05",
      items: "Veg Burger x1",
      status: "Ready",
    },
    {
      table: "T-08",
      items: "Momos x3",
      status: "Pending",
    },
    {
      table: "T-03",
      items: "Spring Roll x2",
      status: "Preparing",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6 pt-28">
      {/* Heading */}
      <div className="mb-8 flex justify-between ">
        <div>
          {" "}
          <h1 className="text-4xl font-black text-slate-800">
            Restaurant Dashboard
          </h1>
          <p className="text-slate-500 mt-2">
            Monitor orders, tables and menu activity.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className=" flex gap-1 bg-red-500 hover:bg-red-600 text-white py-2 px-1 lg:px-4 h-1/3 lg:h-4/6 rounded-lg transition"
        >
          {" "}
          <FiLogOut className="mr-2 mt-1" size={18} />
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-500 text-sm">{item.title}</p>

                <h2 className="text-4xl font-black mt-2">{item.value}</h2>
              </div>

              <div className="text-3xl text-red-500">{item.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Orders + Tables */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>

          <div className="space-y-4">
            {recentOrders.map((order, index) => (
              <div
                key={index}
                className="flex justify-between items-center border-b pb-4"
              >
                <div>
                  <h3 className="font-bold text-lg">Table {order.table}</h3>

                  <p className="text-slate-500">{order.items}</p>
                </div>

                <span
                  className={`px-4 py-2 rounded-full text-sm font-bold ${
                    order.status === "Ready"
                      ? "bg-green-100 text-green-600"
                      : order.status === "Preparing"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-600"
                  }`}
                >
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Table Status */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Table Status</h2>

          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((table) => (
              <div
                key={table}
                className={`rounded-2xl p-4 text-center font-bold ${
                  table % 3 === 0
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-600"
                }`}
              >
                Table {table}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Card */}
      <div className="mt-8 bg-white rounded-3xl p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-3">Today's Activity</h2>

        <p className="text-slate-600">
          Restaurant is running smoothly. Most tables are occupied and orders
          are being processed on time.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
