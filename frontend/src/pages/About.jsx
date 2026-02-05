import React from "react";
import { FaGlobeAfrica, FaShieldAlt, FaUsers, FaCheckCircle } from "react-icons/fa";

function About() {
  return (
    <div className="bg-[#ffffff] text-[#494947]" style={{ fontFamily: "Montserrat, sans-serif" }}>
      {/* Hero */}
      <section className="bg-[#00731D] text-[#ffffff] py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-lg max-w-3xl mx-auto">
          The Zambia Passport Application Portal is a modern digital platform designed to simplify and secure the process of applying for and managing passports.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-4 text-[#00731D]">Our Mission</h2>
          <p className="text-lg">
            To provide citizens with a seamless, transparent, and efficient passport application experience, ensuring accessibility and trust at every step.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4 text-[#00731D]">Our Vision</h2>
          <p className="text-lg">
            To become a benchmark for digital government services in Africa, empowering citizens through innovation and secure technology.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#f9f9f9] py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="text-center p-6 bg-[#ffffff] shadow rounded-lg hover:shadow-lg transition">
            <FaShieldAlt className="text-[#00731D] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Security</h3>
            <p>Protecting citizen data with robust systems and secure processes.</p>
          </div>
          <div className="text-center p-6 bg-[#ffffff] shadow rounded-lg hover:shadow-lg transition">
            <FaUsers className="text-[#00731D] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Accessibility</h3>
            <p>Ensuring services are available to all citizens, everywhere.</p>
          </div>
          <div className="text-center p-6 bg-[#ffffff] shadow rounded-lg hover:shadow-lg transition">
            <FaCheckCircle className="text-[#00731D] text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Efficiency</h3>
            <p>Delivering faster, reliable passport services with minimal delays.</p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">What We Offer</h2>
        <ul className="space-y-4 text-lg list-disc list-inside">
          <li>Online passport application and renewal</li>
          <li>Secure document upload and verification</li>
          <li>Real-time application tracking</li>
          <li>Admin review and approval workflows</li>
          <li>24/7 customer support</li>
        </ul>
      </section>

      {/* Global Impact */}
      <section className="bg-[#00731D] text-[#ffffff] py-16 px-6 text-center">
        <FaGlobeAfrica className="text-6xl mx-auto mb-6" />
        <h2 className="text-3xl font-bold mb-4">Driving Digital Transformation</h2>
        <p className="text-lg max-w-3xl mx-auto">
          Our platform is part of a broader vision to modernize government services across Africa, making them more citizen-centric, secure, and efficient.
        </p>
      </section>
    </div>
  );
}

export default About;
