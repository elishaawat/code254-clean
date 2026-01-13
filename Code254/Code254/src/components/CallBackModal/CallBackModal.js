import React, { useState } from "react";
import emailjs from "emailjs-com";

const CallBackModal = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const sendRequest = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_xxxxxx",     // Your EmailJS service ID
        "template_xxxxxx",    // Your EmailJS template ID
        e.target,
        "public_xxxxxx"       // Your EmailJS public key
      )
      .then(
        () => {
          setLoading(false);
          setDone(true);

          setTimeout(() => {
            setDone(false);
            onClose();
          }, 1500);
        },
        () => {
          setLoading(false);
          alert("Something went wrong. Try again.");
        }
      );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-[90%] max-w-md">
        <h3 className="text-xl font-bold mb-4">Request a Call Back</h3>

        {done ? (
          <div className="text-green-600 font-semibold text-center py-6">
            Request Sent ✓
          </div>
        ) : (
          <form onSubmit={sendRequest} className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="border p-2 rounded"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              className="border p-2 rounded"
              required
            />

            <input
              type="text"
              name="time"
              placeholder="Preferred Time (Optional)"
              className="border p-2 rounded"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white py-2 rounded"
              disabled={loading}
            >
              {loading ? "Sending..." : "Request Call Back"}
            </button>
          </form>
        )}

        <button
          onClick={onClose}
          className="mt-3 text-sm text-red-500 underline w-full text-center"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default CallBackModal;
