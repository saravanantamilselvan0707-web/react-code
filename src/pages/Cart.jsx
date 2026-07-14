import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { db } from "../firebase/firebase"; 
import { collection, addDoc } from "firebase/firestore";
import QRCode from "qrcode"; 

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty, total, clearCart } = useCart();
  const [showForm, setShowForm] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [nativeQRDataUrl, setNativeQRDataUrl] = useState(""); 

  const MERCHANT_UPI_ID = "helperhub@upi"; 
  const MERCHANT_NAME = "HelperHub Services";

  const [bookingDetails, setBookingDetails] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
    date: "",
    time: "",
    requirements: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails({ ...bookingDetails, [name]: value });
  };

  const saveBookingToFirebase = async () => {
    setLoading(true);
    try {
      const cartItemsToUpload = cart.map((item) => ({
        title: item.title,
        price: Number(item.price),
        qty: Number(item.qty || 1),
      }));

      await addDoc(collection(db, "bookings"), {
        customerDetails: bookingDetails,
        orderedServices: cartItemsToUpload,
        grandTotal: Number(total),
        paymentMethod: "UPI QR Code / Deep Link",
        paymentStatus: "Verification Pending",
        status: "Pending",
        createdAt: new Date(),
      });

      alert("🎉 Booking Registered Successfully!");
      if (clearCart) clearCart(); 
      setShowQRModal(false);
      setShowForm(false);
      setBookingDetails({ name: "", phone: "", city: "", address: "", date: "", time: "", requirements: "" });
    } catch (error) {
      alert("Database error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFirebaseCheckout = async (e) => {
    e.preventDefault(); 
    if (!bookingDetails.name || !bookingDetails.phone || !bookingDetails.city || !bookingDetails.address || !bookingDetails.date || !bookingDetails.time) {
      alert("Please fill all fields.");
      return;
    }

    const upiString = `upi://pay?pa=${MERCHANT_UPI_ID}&pn=${encodeURIComponent(MERCHANT_NAME)}&am=${total}&cu=INR&tn=${encodeURIComponent("HelperHub Service Payment")}`;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = upiString;
      await saveBookingToFirebase();
    } else {
      try {
        const generatedDataUrl = await QRCode.toDataURL(upiString, { width: 250, margin: 2 });
        setNativeQRDataUrl(generatedDataUrl);
        setShowQRModal(true);
      } catch (err) {
        console.error("QR Code Engine Error: ", err);
        alert("Failed to render QR Code locally.");
      }
    }
  };

  const copyUpiToClipboard = () => {
    navigator.clipboard.writeText(MERCHANT_UPI_ID);
    alert("📋 UPI ID copied!");
  };

  const handleDownloadQR = () => {
    if (!nativeQRDataUrl) return;
    const link = document.createElement("a");
    link.href = nativeQRDataUrl;
    link.download = `helperhub-payment-qr-${total}INR.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto p-8 min-h-screen">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center">
            <h2 className="text-2xl">Cart is Empty</h2>
            <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg inline-block mt-5">Continue Shopping</Link>
          </div>
        ) : (
          <div>
            {cart.map((item) => (
              <div key={item.title} className="border rounded-xl p-5 mb-5 flex justify-between items-center bg-white shadow-sm">
                <div>
                  <h2 className="text-2xl font-bold">{item.title}</h2>
                  <p className="text-gray-600">₹ {item.price}</p>
                  <p className="text-sm text-gray-500">Qty : {item.qty}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => decreaseQty(item.title)} className="bg-yellow-500 text-white px-4 py-2 rounded font-bold">-</button>
                  <button onClick={() => increaseQty(item.title)} className="bg-green-600 text-white px-4 py-2 rounded font-bold">+</button>
                  <button onClick={() => removeFromCart(item.title)} className="bg-red-600 text-white px-4 py-2 rounded">Remove</button>
                </div>
              </div>
            ))}

            <div className="text-right mt-10 border-b pb-8">
              <h2 className="text-3xl font-bold">Total : ₹ {total}</h2>
              {!showForm && (
                <button onClick={() => setShowForm(true)} className="inline-block mt-5 bg-blue-700 text-white px-8 py-3 rounded-lg">Checkout</button>
              )}
            </div>

            {showForm && (
              <form onSubmit={handleFirebaseCheckout} className="mt-10 bg-white border p-6 space-y-4 max-w-3xl mx-auto rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-700 border-b pb-2">Booking Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="name" placeholder="Your Name" value={bookingDetails.name} onChange={handleInputChange} className="w-full border p-3 rounded-lg" required />
                  <input type="tel" name="phone" placeholder="Phone Number" value={bookingDetails.phone} onChange={handleInputChange} className="w-full border p-3 rounded-lg" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select name="city" value={bookingDetails.city} onChange={handleInputChange} className="w-full border p-3 rounded-lg" required>
                    <option value="">Select City</option>
                    <option>Chennai</option>
                    <option>Bangalore</option>
                    <option>Hyderabad</option>
                    <option>Mumbai</option>
                    <option>Delhi</option>
                  </select>
                  <input type="text" name="address" placeholder="Full Address" value={bookingDetails.address} onChange={handleInputChange} className="w-full border p-3 rounded-lg" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="date" name="date" value={bookingDetails.date} onChange={handleInputChange} className="w-full border p-3 rounded-lg" required />
                  <input type="time" name="time" value={bookingDetails.time} onChange={handleInputChange} className="w-full border p-3 rounded-lg" required />
                </div>
                <textarea name="requirements" placeholder="Special Instructions (Optional)" value={bookingDetails.requirements} onChange={handleInputChange} rows="3" className="w-full border p-3 rounded-lg" />
                <div className="flex gap-4 pt-2">
                  <button type="submit" disabled={loading} className="flex-1 bg-green-600 text-white font-bold py-3.5 rounded-lg">{loading ? "Processing..." : "Confirm Booking & Order"}</button>
                  <button type="button" onClick={() => setShowForm(false)} className="bg-gray-300 text-gray-700 px-6 rounded-lg">Cancel</button>
                </div>
              </form>
            )}

            {showQRModal && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4 z-50">
                <div className="bg-white rounded-2xl p-6 text-center max-w-sm w-full space-y-4 shadow-2xl">
                  <h3 className="text-xl font-bold">Scan QR Code to Pay</h3>
                  <p className="text-2xl font-extrabold text-blue-600">₹ {total}</p>
                  <div className="bg-gray-50 p-4 rounded-xl inline-block border">
                    <img src={nativeQRDataUrl} alt="UPI QR" className="w-[200px] h-[200px] mx-auto shadow-sm" />
                  </div>
                  <div className="text-sm bg-gray-100 p-2.5 rounded-lg text-left">
                    <p className="font-mono text-gray-700 font-bold text-center">{MERCHANT_UPI_ID}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={copyUpiToClipboard} className="bg-blue-50 text-blue-600 font-semibold p-2.5 rounded-lg text-xs hover:bg-blue-100 transition">📋 Copy UPI ID</button>
                    <button type="button" onClick={handleDownloadQR} className="bg-purple-50 text-purple-600 font-semibold p-2.5 rounded-lg text-xs hover:bg-purple-100 transition">⬇️ Download QR</button>
                  </div>
                  <div className="pt-2 border-t space-y-2">
                    <button type="button" onClick={saveBookingToFirebase} disabled={loading} className="w-full bg-green-600 text-white font-bold p-3 rounded-lg text-sm shadow">{loading ? "Registering..." : "👍 I Have Paid & Confirmed"}</button>
                    <button type="button" onClick={() => setShowQRModal(false)} className="w-full bg-gray-100 text-gray-500 p-2 rounded-lg text-xs">Go Back</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Cart;
