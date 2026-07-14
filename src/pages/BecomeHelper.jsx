import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { db } from "../firebase/firebase"; 
import { collection, addDoc } from "firebase/firestore";

function BecomeHelper() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    location: "",
    experience: "",
  });

  const [selectedServices, setSelectedServices] = useState({
    "Automatic Driver": false,
    "Manual Driver": false,
    "Shopping Partner": false,
    "Walking Partner": false,
    "Boot & Bag Loader": false,
    "Supermarket Squad": false,
    "Kitchen Cleaning": false,
    "House Cleaning": false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (serviceName) => {
    setSelectedServices({
      ...selectedServices,
      [serviceName]: !selectedServices[serviceName],
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.email ||
      !formData.city ||
      !formData.location
    ) {
      alert("Please fill all required profile fields.");
      return;
    }

    const servicesToSave = Object.keys(selectedServices).filter(
      (service) => selectedServices[service] === true
    );

    if (servicesToSave.length === 0) {
      alert("Please check at least one service you can offer.");
      return;
    }

    try {
      await addDoc(collection(db, "helpers"), {
        ...formData,
        services: servicesToSave,
        status: "Approved", 
        createdAt: new Date(),
      });

      alert("Registration Successful!");

      // Reset form fields on success
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        city: "",
        location: "",
        experience: "",
      });

      setSelectedServices({
        "Automatic Driver": false,
        "Manual Driver": false,
        "Shopping Partner": false,
        "Walking Partner": false,
        "Boot & Bag Loader": false,
        "Supermarket Squad": false,
        "Kitchen Cleaning": false,
        "House Cleaning": false,
      });

    } catch (error) {
      console.error("Firestore Save Error:", error);
      alert("Registration failed: " + error.message);
    }
  };

  return (
    <>
      <Navbar />

      <div className="bg-gray-100 min-h-screen py-10">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-8">
          <h1 className="text-4xl text-center text-green-700 font-bold mb-8">
            Become a Helper
          </h1>

          <form onSubmit={handleRegister}>
            <div className="grid md:grid-cols-2 gap-5">
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="border p-3 rounded-lg"
                placeholder="Full Name"
                required
              />

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="border p-3 rounded-lg"
                placeholder="Phone Number"
                required
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="border p-3 rounded-lg"
                placeholder="Gmail Address"
                required
              />

              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="border p-3 rounded-lg"
                required
              >
                <option value="">Select City</option>
                <option>Chennai</option>
                <option>Bangalore</option>
                <option>Hyderabad</option>
                <option>Mumbai</option>
                <option>Delhi</option>
              </select>

              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="border p-3 rounded-lg md:col-span-2"
                placeholder="Location"
                required
              />
            </div>

            <h2 className="text-2xl font-bold mt-8 mb-4">Services You Offer</h2>

            <div className="grid md:grid-cols-2 gap-3">
              {Object.keys(selectedServices).map((serviceName) => (
                <label key={serviceName} className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedServices[serviceName]}
                    onChange={() => handleCheckboxChange(serviceName)}
                    className="w-4 h-4 accent-green-600"
                  />{" "}
                  {serviceName}
                </label>
              ))}
            </div>

            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              rows="5"
              className="border rounded-lg p-3 mt-8 w-full"
              placeholder="Experience (Optional)"
            />

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg w-full mt-8 font-medium transition duration-200"
            >
              Register as Helper
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default BecomeHelper;
