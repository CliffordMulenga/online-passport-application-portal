import React from "react";
import { Link } from "react-router-dom";
import { FaBolt, FaHeadset, FaLaptop } from "react-icons/fa";

function Home() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#494947]" style={{ fontFamily: "Montserrat, sans-serif" }}>
      {/* Hero Section */}
      <section className="bg-[#00731D] text-[#ffffff] py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-6">Get your passport in days, not weeks</h1>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Fast, secure, and reliable passport services for Zambian citizens.
        </p>
        <div className="space-x-4">
          <Link
            to="/register"
            className="bg-[#35ff69] text-[#000000] px-8 py-3 rounded font-semibold hover:bg-[#2ee65f] transition-colors"
          >
            Apply Now
          </Link>
          <Link to="/about" className="underline text-[#ffffff] font-medium hover:text-[#35ff69]">
            How It Works
          </Link>
        </div>
        <div className="mt-8 text-sm opacity-80">Trusted by thousands | ★★★★★ 4.9</div>
      </section>

      {/* Steps Section */}
      <section className="py-16 px-6 bg-[#f9f9f9]">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-[#ffffff] shadow rounded-lg p-8 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-4">1. Complete Your Application</h3>
            <p className="text-[#494947]">Fill out the passport form with guided steps, saving time and effort.</p>
          </div>
          <div className="bg-[#ffffff] shadow rounded-lg p-8 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-4">2. Upload Your Documents</h3>
            <p className="text-[#494947]">Securely upload your NRC, birth certificate, and passport photo.</p>
          </div>
          <div className="bg-[#ffffff] shadow rounded-lg p-8 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-4">3. Submit and Track Progress</h3>
            <p className="text-[#494947]">Submit your application and monitor its status in real time.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-[#ffffff]">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="text-center p-6 hover:bg-[#f9f9f9] rounded-lg transition">
            <FaBolt className="text-[#00731D] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Expedited Processing</h3>
            <p className="text-[#494947]">Get your passport faster with priority handling.</p>
          </div>
          <div className="text-center p-6 hover:bg-[#f9f9f9] rounded-lg transition">
            <FaHeadset className="text-[#00731D] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
            <p className="text-[#494947]">Our team is here to help you anytime, anywhere.</p>
          </div>
          <div className="text-center p-6 hover:bg-[#f9f9f9] rounded-lg transition">
            <FaLaptop className="text-[#00731D] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Online Application</h3>
            <p className="text-[#494947]">Apply from the comfort of your home with our secure portal.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#00731D] text-[#ffffff] text-center py-6 mt-auto">
        <p>&copy; 2025 Zambia Passport Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
