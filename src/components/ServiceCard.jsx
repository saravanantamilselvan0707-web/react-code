import { useState } from "react";
import { useCart } from "../context/CartContext";

function ServiceCard({ title, price, icon }) {
  const { addToCart } = useCart();
  
  // Dropdown option states
  const [driveType, setDriveType] = useState("Automatic");
  const [kitchenOption, setKitchenOption] = useState("Full Kitchen");
  const [houseSize, setHouseSize] = useState("2BHK");
  const [partnerType, setPartnerType] = useState("Shopping Partner");

  // Category detection keywords
  const isDriverService = title.toLowerCase().includes("driver");
  const isKitchenService = title.toLowerCase().includes("kitchen");
  const isHouseService = title.toLowerCase().includes("house");
  const isPartnerService = title.toLowerCase().includes("partner");

  // Compute dynamic titles and price figures based on chosen values
  let currentTitle = title;
  let currentPrice = price;

  if (isDriverService) {
    currentTitle = `${driveType} Driver`;
    currentPrice = driveType === "Automatic" ? 599 : 499;
  } else if (isKitchenService) {
    currentTitle = `Kitchen Cleaning (${kitchenOption})`;
    switch(kitchenOption) {
      case "Fridge": currentPrice = 299; break;
      case "Chimney": currentPrice = 399; break;
      case "Floor Mopping": currentPrice = 199; break;
      case "Stove": currentPrice = 149; break;
      case "Fan Cleaning": currentPrice = 99; break;
      case "Window": currentPrice = 149; break;
      default: currentPrice = 699;
    }
  } else if (isHouseService) {
    currentTitle = `House Cleaning (${houseSize})`;
    currentPrice = houseSize === "2BHK" ? 1999 : 2499;
  } else if (isPartnerService) {
    currentTitle = partnerType;
    switch(partnerType) {
      case "Walking Partner": currentPrice = 249; break;
      case "Supermarket Squad": currentPrice = 399; break;
      default: currentPrice = 299;
    }
  }

  const handleAddCart = () => {
    addToCart({
      title: currentTitle,
      price: Number(currentPrice),
      icon,
      qty: 1
    });

    alert(`🛒 Added ${currentTitle} to your cart!`);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-6 text-center border flex flex-col justify-between min-h-[390px]">
      
      <div>
        <div className="text-5xl mb-4">{icon}</div>

        <h3 className="text-xl font-bold text-gray-800">
          {isPartnerService ? partnerType : currentTitle}
        </h3>

        <p className="text-green-600 text-2xl font-bold mt-3">
          ₹ {currentPrice}
        </p>

        {/* Driver Option Selector Dropdown */}
        {isDriverService && (
          <div className="mt-4 text-left">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
              Select Drive Type:
            </label>
            <select
              value={driveType}
              onChange={(e) => setDriveType(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-gray-700 p-2.5 rounded-lg font-medium text-sm"
            >
              <option value="Automatic">🚙 Automatic Transmission</option>
              <option value="Manual">🕹️ Manual Transmission</option>
            </select>
          </div>
        )}

        {/* Kitchen Sub-Area Choice Dropdown */}
        {isKitchenService && (
          <div className="mt-4 text-left">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
              Select Kitchen Area:
            </label>
            <select
              value={kitchenOption}
              onChange={(e) => setKitchenOption(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-gray-700 p-2.5 rounded-lg font-medium text-sm"
            >
              <option value="Full Kitchen">✨ Full Kitchen Cleaning</option>
              <option value="Fridge">🧊 Fridge Cleaning</option>
              <option value="Chimney">💨 Chimney Cleaning</option>
              <option value="Floor Mopping">🧼 Floor Mopping</option>
              <option value="Stove">🔥 Stove Cleaning</option>
              <option value="Fan Cleaning">🪭 Fan Cleaning</option>
              <option value="Window">🪟 Window Cleaning</option>
            </select>
          </div>
        )}

        {/* House Size Choice Dropdown */}
        {isHouseService && (
          <div className="mt-4 text-left">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
              Select House Size:
            </label>
            <select
              value={houseSize}
              onChange={(e) => setHouseSize(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-gray-700 p-2.5 rounded-lg font-medium text-sm"
            >
              <option value="2BHK">🏡 2 BHK Apartment</option>
              <option value="3BHK">🏰 3 BHK Apartment</option>
            </select>
          </div>
        )}

        {/* Partner Sub-Service Choice Dropdown */}
        {isPartnerService && (
          <div className="mt-4 text-left">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
              Select Partner Service:
            </label>
            <select
              value={partnerType}
              onChange={(e) => setPartnerType(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-gray-700 p-2.5 rounded-lg font-medium text-sm"
            >
              <option value="Shopping Partner">🛍️  Partner</option>
              <option value="Walking Partner">🚶 Walking Partner</option>
              <option value="Supermarket Squad">🛒 Supermarket Squad</option>
            </select>
          </div>
        )}
      </div>

      {/* Button changed back to Add to Cart */}
      <button
        onClick={handleAddCart}
        className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-medium transition duration-200 shadow-sm"
      >
        🛒 Add to Cart
      </button>

    </div>
  );
}

export default ServiceCard;
