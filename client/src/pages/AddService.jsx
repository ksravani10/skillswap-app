import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AuthContext from "../context/AuthContext";

const AddService = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Development",
    price: "",
    location: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`, // Pass the token!
        },
      };

      await axios.post("https://skillswap-app-z385.onrender.com/api/services", formData, config);
      navigate("/"); // Go back home after success
    } catch (error) {
      alert("Error posting service");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Post a New Service</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Service Title (e.g., Teach React)"
            className="w-full p-2 border rounded"
            onChange={handleChange}
            required
          />
          
          <textarea
            name="description"
            placeholder="Describe what you will do..."
            className="w-full p-2 border rounded h-24"
            onChange={handleChange}
            required
          ></textarea>

          <select
            name="category"
            className="w-full p-2 border rounded"
            onChange={handleChange}
          >
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Music">Music</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Other">Other</option>
          </select>

          <div className="flex gap-4">
            <input
              type="number"
              name="price"
              placeholder="Price (Credits)"
              className="w-full p-2 border rounded"
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="location"
              placeholder="Location (e.g., Remote)"
              className="w-full p-2 border rounded"
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition font-bold"
          >
            Post Service
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddService;