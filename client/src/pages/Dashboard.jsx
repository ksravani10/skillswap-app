import { useEffect, useState, useContext } from "react";
import AuthContext from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, token } = useContext(AuthContext);
  const [myServices, setMyServices] = useState([]);
  const [orders, setOrders] = useState([]); // Things I bought
  const [sales, setSales] = useState([]); // Things I sold (Earnings)
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return; 
    }
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };

        // 1. Fetch My Services
        const serviceRes = await axios.get(
          "https://skillswap-app-z385.onrender.com/api/services/my-services",
          config
        );
        setMyServices(serviceRes.data);

        // 2. Fetch My Transactions (Orders & Sales)
        const transRes = await axios.get(
          "https://skillswap-app-z385.onrender.com/api/transactions/my-transactions",
          config
        );
        setOrders(transRes.data.orders);
        setSales(transRes.data.sales);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching data", error);
        setLoading(false);
      }
    };

    if (user) fetchData();
  }, [user, token]);

  // Handle Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        await axios.delete(`https://skillswap-app-z385.onrender.com/api/services/${id}`, config);

        // Remove from UI immediately
        setMyServices(myServices.filter((service) => service._id !== id));
      } catch (error) {
        alert("Failed to delete service");
      }
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    // ADDED BACKGROUND COLOR HERE (bg-blue-50)
    <div className="min-h-screen bg-blue-50 p-6">
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          User Dashboard
        </h1>

        {/* --- STATS SECTION --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <p className="text-gray-500">Wallet Balance</p>
            <p className="text-3xl font-bold text-gray-800">
              {user?.walletBalance} Credits
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <p className="text-gray-500">Services Sold (Earnings)</p>
            <p className="text-3xl font-bold text-gray-800">{sales.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
            <p className="text-gray-500">Services Bought (Orders)</p>
            <p className="text-3xl font-bold text-gray-800">{orders.length}</p>
          </div>
        </div>

        {/* --- HISTORY SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* ORDERS (Where I spent money) */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
              📦 My Purchases (Sent Requests)
            </h2>
            {orders.length === 0 ? (
              <p className="text-gray-500 text-sm">
                You haven't requested anything yet.
              </p>
            ) : (
              <ul className="space-y-3">
                {orders.map((order) => (
                  <li
                    key={order._id}
                    className="flex justify-between items-center bg-gray-50 p-4 rounded shadow-sm border-l-4 border-blue-400"
                  >
                    <div>
                      <p className="font-bold text-gray-800 text-lg">
                        {order.service?.title || "Deleted Service"}
                      </p>
                      <p className="text-sm text-gray-600">
                        Seller:{" "}
                        <span className="font-semibold">
                          {order.seller?.name}
                        </span>
                      </p>

                      <div className="mt-2">
                        <p className="text-xs text-gray-500 mb-1">
                          Contact them to start:
                        </p>
                        <a
                          href={`mailto:${order.seller?.email}`}
                          className="text-blue-600 text-sm font-bold hover:underline flex items-center gap-1"
                        >
                          ✉️ {order.seller?.email}
                        </a>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block text-red-500 font-bold text-lg">
                        -{order.cost} Credits
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* SALES (Where I earn money) */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
              💰 My Jobs (Incoming Requests)
            </h2>
            <p className="text-sm text-gray-600 mb-2">
              This is how you earn credits!
            </p>
            {sales.length === 0 ? (
              <p className="text-gray-500 text-sm">
                No one has requested your services yet.
              </p>
            ) : (
              <ul className="space-y-3">
                {sales.map((sale) => (
                  <li
                    key={sale._id}
                    className="flex justify-between items-center bg-green-50 p-3 rounded border border-green-100"
                  >
                    <div>
                      <p className="font-bold text-gray-700">
                        {sale.service?.title || "Deleted Service"}
                      </p>
                      <p className="text-xs text-gray-500">
                        Buyer: {sale.buyer?.name}
                      </p>
                    </div>
                    <span className="text-green-600 font-bold">
                      +{sale.cost} Credits
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* --- MY SERVICES SECTION --- */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Manage My Services
        </h2>
        {myServices.length === 0 ? (
          <p className="text-gray-500">You haven't posted any services.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myServices.map((service) => (
              <div
                key={service._id}
                className="bg-white p-6 rounded-lg shadow border border-gray-200 hover:shadow-lg transition"
              >
                <h3 className="text-xl font-bold text-gray-800">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2">{service.category}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-bold text-green-600">
                    {service.price} Credits
                  </span>

                  {/* WORKING DELETE BUTTON */}
                  <button
                    onClick={() => handleDelete(service._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
