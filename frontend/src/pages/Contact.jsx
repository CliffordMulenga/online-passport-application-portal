import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa";

function Contact() {
  return (
    <div className="bg-[#ffffff] text-[#494947]" style={{ fontFamily: "Montserrat, sans-serif" }}>
      {/* Hero */}
      <section className="bg-[#00731D] text-[#ffffff] py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg max-w-2xl mx-auto">
          We’re here to help with your passport application. Reach out to us anytime.
        </p>
      </section>

      {/* Contact Details */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-6 text-[#00731D]">Get in Touch</h2>
          <ul className="space-y-4 text-lg">
            <li className="flex items-center">
              <FaEnvelope className="text-[#00731D] mr-3" /> support@passport.gov.zm
            </li>
            <li className="flex items-center">
              <FaPhoneAlt className="text-[#00731D] mr-3" /> +260-211-123456
            </li>
            <li className="flex items-center">
              <FaMapMarkerAlt className="text-[#00731D] mr-3" /> Passport Office, Lusaka, Zambia
            </li>
            <li className="flex items-center">
              <FaClock className="text-[#00731D] mr-3" /> Mon – Fri: 08:00 – 17:00
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-[#00731D]">Send Us a Message</h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#35ff69]"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-[#00731D] text-[#ffffff] py-3 rounded font-semibold hover:bg-[#35ff69] transition"
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-[#f9f9f9] py-16 px-6 text-center">
        <h2 className="text-2xl font-bold mb-6 text-[#00731D]">Find Us</h2>
        <div className="max-w-4xl mx-auto h-64 bg-[#e5e5e5] rounded-lg flex items-center justify-center text-[#494947]">
          Map Placeholder (Embed Google Maps here)
        </div>
      </section>
    </div>
  );
}

export default Contact;
