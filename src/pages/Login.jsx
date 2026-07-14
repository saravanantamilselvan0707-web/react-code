import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { googleLogin } from "../services/auth";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/firebase";
import { doc, setDoc } from "firebase/firestore";

function Login() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      // Google Sign-In
      const user = await googleLogin();

      // Save user information to Firestore
      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          phone: user.phoneNumber || "",
          createdAt: new Date().toISOString(),
        },
        { merge: true }
      );

      alert(`Welcome ${user.displayName}`);

      // Go to Home page
      navigate("/");
    } catch (err) {
      console.error("Login Error:", err);
      alert(err.message);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

          <h1 className="text-3xl font-bold text-center mb-3">
            Login
          </h1>

          <p className="text-center text-gray-500 mb-6">
            Sign in using your Google account
          </p>

          <button
            onClick={handleLogin}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Continue with Google
          </button>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Login;