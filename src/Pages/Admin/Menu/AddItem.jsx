import React, { useState } from "react";
import { FaArrowLeft, FaPlus, FaImage } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AddItem = () => {
  const navigate = useNavigate();

  const [item, setItem] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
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

    console.log("New Item:", item);

    alert("Item Added Successfully");

    setItem({
      name: "",
      category: "Pizza",
      price: "",
      description: "",
      image: "",
      available: true,
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 pt-28 px-6 pb-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-black text-gray-900">
              Add New Item
            </h1>

            <p className="text-gray-500 mt-2">
              Add a new food item to your restaurant menu.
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

          {/* Image Preview */}
          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <h2 className="text-xl font-bold mb-4">
              Item Preview
            </h2>

            {item.image ? (
              <img
                src={item.image}
                alt="preview"
                className="w-full h-72 object-cover rounded-2xl"
              />
            ) : (
              <div className="w-full h-72 bg-slate-100 rounded-2xl flex flex-col items-center justify-center text-gray-400">
                <FaImage size={50} />
                <p className="mt-3">Image Preview</p>
              </div>
            )}

            <div className="mt-5">
              <label className="block font-semibold mb-2">
                Image URL
              </label>

              <input
                type="text"
                name="image"
                value={item.image}
                onChange={handleChange}
                placeholder="Paste image URL..."
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm">

            <form onSubmit={handleSubmit}>

              {/* Name */}
              <div className="mb-5">
                <label className="block font-semibold mb-2">
                  Item Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={item.name}
                  onChange={handleChange}
                  placeholder="Enter item name"
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>

              {/* Category + Price */}
              <div className="grid md:grid-cols-2 gap-5 mb-5">

                <div>
                  <label className="block font-semibold mb-2">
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
                    <option>Dessert</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Price (₹)
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={item.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>

              </div>

              {/* Description */}
              <div className="mb-5">
                <label className="block font-semibold mb-2">
                  Description
                </label>

                <textarea
                  rows="5"
                  name="description"
                  value={item.description}
                  onChange={handleChange}
                  placeholder="Write item description..."
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {/* Availability */}
              <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold">
                    Available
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

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition"
              >
                <FaPlus />
                Add Item
              </button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AddItem;