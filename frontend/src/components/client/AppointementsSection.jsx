import React, { useState } from "react";
import axios from "axios";

const Appointments = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // POST request to backend API
      await axios.post("/api/appointments", formData);
      alert("Appointment booked successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        notes: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error booking appointment.");
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">
        Book Your Appointment
      </h2>
      <p className="text-gray-700 text-center mb-8">
        Schedule your visit with our opticians
      </p>
      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto bg-white shadow-md p-6 rounded-lg grid gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <select
          name="time"
          value={formData.time}
          onChange={handleChange}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        >
          <option value="">Select Time Slot</option>
          <option>Morning 09:00 - 12:00</option>
          <option>Afternoon 13:00 - 17:00</option>
        </select>
        <textarea
          name="notes"
          placeholder="Notes / Reason"
          value={formData.notes}
          onChange={handleChange}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
        >
          Book Appointment
        </button>
      </form>
    </section>
  );
};

export default Appointments;