import React, { useState } from "react";
import { FaPlus, FaSearch, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Menu = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      console.log("Deleted Item ID:", id);
      alert("Item Deleted Successfully");
    }
  };

  const menuItems = [
    {
      id: 1,
      name: "Paneer Pizza",
      category: "Pizza",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Veg Burger",
      category: "Burger",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Veg Momos",
      category: "Momos",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Shahi Paneer",
      category: "Main Course",
      price: 240,
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&auto=format&fit=crop",
    },
  ];

  const filteredItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] px-6 pt-32 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
        <div>
          <h1 className="text-4xl font-black text-gray-900">Menu Management</h1>
          <p className="text-gray-500 mt-2">
            Manage all restaurant menu items.
          </p>
        </div>

        <button
          className="flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-2xl font-semibold hover:bg-red-700 transition"
          onClick={() => navigate("/admin/add-item")}
        >
          <FaPlus />
          Add Item
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-3xl shadow-sm mb-8">
        <div className="flex items-center gap-3">
          <FaSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search menu item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* Menu Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-52 object-cover"
            />

            <div className="p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold">{item.name}</h2>

                  <p className="text-gray-500 text-sm mt-1">{item.category}</p>
                </div>

                <span className="font-black text-red-600">₹{item.price}</span>
              </div>

              <div className="flex gap-3 mt-5">
                <button className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-100"
                  onClick={() => navigate(`/admin/edit-item/${item.id}`)}
                >
                  <FaEdit />
                  Edit
                </button>

                <button className="flex-1 bg-red-50 text-red-600 py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-red-100"
                  onClick={() => handleDelete(item.id)}
                >
                  <FaTrash />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
