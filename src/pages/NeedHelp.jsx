import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom"; 
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { db } from "../firebase/firebase"; 
import { collection, addDoc } from "firebase/firestore";

function NeedHelp() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const prices = {
    "Automatic Driver": 599,
    "Manual Driver": 499,
    "Shopping Partner": 299,
    "Walking Partner": 249,
    "Supermarket Squad": 399,
    "Full Kitchen Cleaning": 699,
    "Kitchen Cleaning (Fridge)": 299,
    "Kitchen Cleaning (Chimney)": 399,
    "Kitchen Cleaning (Floor Mopping)": 199,
    "Kitchen Cleaning (Stove)": 149,
    "Kitchen Cleaning (Fan Cleaning)": 99,
    "Kitchen Cleaning (Window)": 149,
    "House Cleaning (2BHK)": 1999,
    "House Cleaning (3BHK)": 2499,
  };

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
    date: "",
    time: "",
    service: "",
    price: "",
    requirements: "",
  });

  useEffect(() => {
    if (location.state?.service) {
      setForm((prevForm) => ({
        ...prevForm,
        service: location.state.service,
        price: location.state.price || prices[location.state.service] || "",
      }));
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "service") {
      setForm({
        ...form,
        service: value,
        price: prices[value] || "",
      });
    } else {
      setForm({
        ...form,
        [name]: value,
      });
    }
  };

  const handleBookingSubmit = async () => {
    if (
      !form.name ||
      !form.phone ||
      !form.city ||
      !form.address ||
      !form.date ||
      !form.time ||
      !form.service
    ) {
      alert("Please fill all fields before booking.");
      return;
    }

    try {
      // 1. Save data to Firebase
      await addDoc(collection(db, "bookings"), {
        name: form.name,
        phone: form.phone,
        city: form.city,
        address: form.address,
        date: form.date,
        time: form.time,
        service: form.service,
        price: Number(form.price),
        requirements: form.requirements,
        status: "Pending",
        createdAt: new Date(),
      });

      // 2. Add to Cart State Context
      addToCart({
        title: form.service,
        price: Number(form.price),
        qty: 1,
      });

      alert("Booking Saved & Added to Cart Successfully!");
      
      // 3. Go to the cart view page
      navigate("/cart");

    } catch (error) {
      console.error("Firebase Error: ", error);
      alert("Error saving your booking data.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="bg-gray-100 min-h-screen py-10">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-xl p-8">
          <h1 className="text-4xl font-bold text-blue-700 text-center mb-8">
            Complete Your Booking Details
          </h1>

          <div className="grid md:grid-cols-2 gap-5">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border p-3 rounded-lg w-full" />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" className="border p-3 rounded-lg w-full" />
            
            <select name="city" value={form.city} onChange={handleChange} className="border p-3 rounded-lg w-full">
              <option value="">Select City</option>
              <option>Chennai</option>
              <option>Bangalore</option>
              <option>Hyderabad</option>
              <option>Mumbai</option>
              <option>Delhi</option>
            </select>

            <input name="address" value={form.address} onChange={handleChange} placeholder="Address" className="border p-3 rounded-lg w-full" />
            <input type="date" name="date" value={form.date} onChange={handleChange} className="border p-3 rounded-lg w-full" />
            <input type="time" name="time" value={form.time} onChange={handleChange} className="border p-3 rounded-lg w-full" />

            <select name="service" value={form.service} onChange={handleChange} className="border p-3 rounded-lg md:col-span-2 w-full">
              <option value="">Select Service</option>
              <optgroup label="Driver">
                <option value="Automatic Driver">Automatic Driver</option>
                <option value="Manual Driver">Manual Driver</option>
              </optgroup>
              <optgroup label="Partner Service">
                <option value="Shopping Partner">Shopping Partner</option>
                <option value="Walking Partner">Walking Partner</option>
                <option value="Supermarket Squad">Supermarket Squad</option>
              </optgroup>
              <optgroup label="Cleaning">
                <option value="Full Kitchen Cleaning">Full Kitchen Cleaning</option>
                <option value="Kitchen Cleaning (Fridge)">Kitchen Cleaning (Fridge)</option>
                <option value="Kitchen Cleaning (Chimney)">Kitchen Cleaning (Chimney)</option>
                <option value="Kitchen Cleaning (Floor Mopping)">Kitchen Cleaning (Floor Mopping)</option>
                <option value="Kitchen Cleaning (Stove)">Kitchen Cleaning (Stove)</option>
                <option value="Kitchen Cleaning (Fan Cleaning)">Kitchen Cleaning (Fan Cleaning)</option>
                <option value="Kitchen Cleaning (Window)">Kitchen Cleaning (Window)</option>
                <option value="House Cleaning (2BHK)">House Cleaning (2BHK)</option>
                <option value="House Cleaning (3BHK)">House Cleaning (3BHK)</option>
              </optgroup>
            </select>

            <textarea name="requirements" value={form.requirements} onChange={handleChange} rows="5" placeholder="Other Requirements..." className="border rounded-lg p-3 md:col-span-2 w-full" />
          </div>

          {form.price && (
            <div className="mt-8 text-center">
              <h2 className="text-4xl font-bold text-green-600">₹ {form.price}</h2>
            </div>
          )}

          <div className="mt-8">
            <button onClick={handleBookingSubmit} className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg text-lg font-medium transition duration-200">
              🛒 Confirm Booking & Add to Cart
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default NeedHelp;
