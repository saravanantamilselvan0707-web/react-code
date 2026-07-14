import { Link } from "react-router-dom"; 
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";

function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-gray-100 min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">

            <h1 className="text-5xl md:text-6xl font-bold">
              Book Trusted Helpers Near You
            </h1>

            <p className="mt-6 text-xl">
              Drivers • Cleaning • Shopping • Walking • Home Services
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">

              <Link
                to="/need-help"
                className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Need Help
              </Link>

              <Link
                to="/become-helper"
                className="bg-green-500 px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition"
              >
                Become a Helper
              </Link>

            </div>
          </div>
        </section>

        {/* Services */}
        <section className="max-w-7xl mx-auto px-6 py-16">

          <h2 className="text-4xl font-bold text-center mb-12">
            Popular Services
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {/* Singular dynamic cards managing dropdown selection internally */}
            <ServiceCard
              title="Driver"
              price="599"
              icon="🚗"
            />

            <ServiceCard
              title="Partner"
              price="299"
              icon="🛒"
            />

            <ServiceCard
              title="Kitchen Cleaning"
              price="699"
              icon="🧹"
            />

            <ServiceCard
              title="House Cleaning"
              price="1999"
              icon="🏠"
            />

          </div>

        </section>

        {/* Why Choose Us */}
        <section className="bg-white py-16">

          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-12">
              Why Choose HelperHub?
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="bg-gray-100 rounded-xl p-8 shadow">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold">
                  Verified Helpers
                </h3>
                <p className="mt-3 text-gray-600">
                  Trusted and verified service partners for your safety.
                </p>
              </div>

              <div className="bg-gray-100 rounded-xl p-8 shadow">
                <div className="text-5xl mb-4">⚡</div>
                <h3 className="text-xl font-bold">
                  Fast Booking
                </h3>
                <p className="mt-3 text-gray-600">
                  Book services in less than one minute.
                </p>
              </div>

              <div className="bg-gray-100 rounded-xl p-8 shadow">
                <div className="text-5xl mb-4">💰</div>
                <h3 className="text-xl font-bold">
                  Affordable Prices
                </h3>
                <p className="mt-3 text-gray-600">
                  Transparent pricing with no hidden charges.
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* Call to Action */}
        <section className="bg-blue-700 text-white py-16">

          <div className="max-w-5xl mx-auto text-center px-6">

            <h2 className="text-4xl font-bold">
              Ready to Book?
            </h2>

            <p className="mt-5 text-lg">
              Find trusted helpers in your city today.
            </p>

            <Link
              to="/need-help"
              className="inline-block mt-8 bg-white text-blue-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
            >
              Book Now
            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Home;
