import React, { useState } from "react";
import { FaArrowLeft, FaSave, FaImage } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";

const EditItem = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [item, setItem] = useState({
    name: "Paneer Pizza",
    category: "Pizza",
    price: 250,
    description: "Delicious paneer pizza with extra cheese.",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    available: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setItem({
      ...item,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Updated Item :", item);

    alert("Item Updated Successfully");
  };

  return (
    <div className="min-h-screen bg-slate-100 pt-28 px-6 pb-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-black text-gray-900">
              Edit Menu Item
            </h1>

            <p className="text-gray-500 mt-2">
              Update food details (ID: {id})
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white px-5 py-3 rounded-2xl shadow hover:shadow-lg"
          >
            <FaArrowLeft />
            Back
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Image Section */}
          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <h2 className="font-bold text-xl mb-4">
              Item Preview
            </h2>

            <img
              src={item.image}
              alt={item.name}
              className="w-full h-72 object-cover rounded-2xl"
            />

            <div className="mt-5">
              <label className="font-semibold block mb-2">
                Image URL
              </label>

              <div className="relative">
                <FaImage className="absolute left-4 top-4 text-gray-400" />

                <input
                  type="text"
                  name="image"
                  value={item.image}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm">

            <form onSubmit={handleSubmit}>

              <div className="mb-5">
                <label className="font-semibold block mb-2">
                  Item Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={item.name}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-5 mb-5">

                <div>
                  <label className="font-semibold block mb-2">
                    Category
                  </label>

                  <select
                    name="category"
                    value={item.category}
                    onChange={handleChange}
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option>Pizza</option>
                    <option>Burger</option>
                    <option>Momos</option>
                    <option>Main Course</option>
                    <option>Drinks</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold block mb-2">
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={item.price}
                    onChange={handleChange}
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

              </div>

              <div className="mb-5">
                <label className="font-semibold block mb-2">
                  Description
                </label>

                <textarea
                  rows="5"
                  name="description"
                  value={item.description}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="flex items-center justify-between bg-slate-50 rounded-2xl p-4 mb-6">

                <div>
                  <h3 className="font-bold">
                    Availability
                  </h3>

                  <p className="text-sm text-gray-500">
                    Show item in customer menu
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={item.available}
                  onChange={() =>
                    setItem({
                      ...item,
                      available: !item.available,
                    })
                  }
                  className="w-5 h-5"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition"
              >
                <FaSave />
                Update Item
              </button>

            </form>

          </div>

        </div>
      </div>
    </div>
  );
};

export default EditItem;