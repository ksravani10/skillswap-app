import { useEffect, useState, useContext } from "react";
import AuthContext from "../context/AuthContext";
import { Link } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const { user, token } = useContext(AuthContext); 
  const [services, setServices] = useState([]);

  // Fetch Services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get("https://skillswap-app-z385.onrender.com/api/services");
        setServices(res.data);
      } catch (error) {
        console.error("Error fetching services", error);
      }
    };
    fetchServices();
  }, []);

  // Handle Request (Buy)
  const handleRequest = async (serviceId) => {
    if (!user) {
      alert("Please login to request a service");
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      const res = await axios.post(
        "https://skillswap-app-z385.onrender.com/api/transactions", 
        { serviceId }, 
        config
      );

      alert(`Success! You have ${res.data.newBalance} credits left.`);
      
      // Update the user balance in LocalStorage manually so we don't need a full reload
      const updatedUser = { ...user, walletBalance: res.data.newBalance };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      // Reload page to show new numbers
      window.location.reload(); 

    } catch (error) {
      alert(error.response?.data?.message || "Transaction failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Hero Section - THIS IS BACK NOW */}
      <div className="text-center mb-10 mt-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Community Marketplace
        </h1>
        <p className="text-gray-600 text-lg">
          Find help, earn credits, build connections.
        </p>
        {!user && (
          <Link to="/register" className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-blue-700 transition">
            Get Started
          </Link>
        )}
      </div>

      {/* Services Grid */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service._id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                  {service.category}
                </span>
                <span className="text-gray-500 text-sm">{service.location}</span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {service.description}
              </p>
            </div>

            <div className="flex justify-between items-center border-t pt-4 mt-auto">
              <span className="font-bold text-green-600 text-lg">
                {service.price} Credits
              </span>
              <button 
                onClick={() => handleRequest(service._id)}
                className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition text-sm font-bold shadow-sm"
              >
                Request
              </button>
            </div>
            <div className="mt-2 text-xs text-gray-400">
              Posted by: {service.provider?.name || "Unknown"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;