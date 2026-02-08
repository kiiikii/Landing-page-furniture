import React, { useState } from "react";
import bgCTA from "../assets/img/lamp.jpg";
import {postSubsEmail} from "../services/apis";

export default function CtaContainer() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const sanitizeInput = (str) => {
    return str.trim().replace(/[<>"/\\|?*]/g, ""); 
  };

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);}

  const handleSubscribe = async (e) => {
    e.preventDefault()
    const cleanEmail = sanitizeInput(email);
    if (!validateEmail(cleanEmail)) {
      setStatusMsg({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    setLoading(true);
    setStatusMsg({ type: "", text: "" });

    try {
      await postSubsEmail({ email: cleanEmail });
      setStatusMsg({ type: "success", text: "Subscription successful!" });
      setEmail(""); // Reset input
    } catch (err) {
      const errorText = err.response?.data?.message || "Something went wrong.";
      setStatusMsg({ type: "error", text: errorText });
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative w-full h-62.5 md:h-185.5 font-saira overflow-hidden">
      {/* Background yang kotak */}
      <div className="absolute inset-0 w-full h-full bg-[#D9D9D9]">
        <img
          src={bgCTA}
          alt="Background CTA"
          className="h-full w-full object-cover"
        />
      </div>  

      <div className="relative w-full h-full max-w-97.5 md:max-w-360 mx-auto">
        {/* untuk Text Content */}
        <div className="absolute left-11.25 md:left-190 top-10 md:top-25 w-74.75 md:w-87.25 text-center md:text-left">
          <h2 className="text-white text-[24px] md:text-[40px] font-semibold leading-[135%] capitalize md:normal-case">
            Get more discount <br className="hidden md:block" /> Off your order
          </h2>
          <p className="text-white text-[14px] md:text-[20px] font-normal leading-[100%] mt-2 md:mt-4">
            Join our mailing list
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubscribe}
          className="absolute w-full px-6.25 md:px-0 md:w-139.5 left-0 md:left-190 top-42.5 md:top-72 flex items-center md:gap-0"
        >
          {/* Inputnya */}
          <div className="relative grow md:flex-none">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email Here"
              required
              className="w-full md:w-[384px] h-10 md:h-15 bg-white rounded-md md:rounded-l-lg md:rounded-r-0 px-4 md:px-6 text-[12px] md:text-[16px] text-[#23262F] placeholder:opacity-50 outline-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="-ml-2.5 md:ml-0 w-26.25 md:w-38 h-10 md:h-15 bg-[#23262F] rounded-lg md:rounded-l-0 md:rounded-r-lg flex items-center justify-center transition-all hover:bg-opacity-90 disabled:opacity-70"
          >
            <span className="text-white text-[12px] md:text-[20px] font-semibold">
              {loading ? "..." : "Shop Now"}
            </span>
          </button>
        </form>

        {statusMsg.text && (
          <div className={`absolute left-11.25 md:left-190 top-53.75 md:top-90 px-3 py-1 rounded text-[12px] md:text-sm ${
            statusMsg.type === "error" ? "bg-red-500/80 text-white" : "bg-green-500/80 text-white"
          }`}>
            {statusMsg.text}
          </div>
        )}
      </div>
    </section>
  );
}
