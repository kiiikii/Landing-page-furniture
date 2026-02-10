  import React, { useState } from "react";
  import useSubs from "../hooks/useSubs";
  import bgLamp from "../../public/img/lamp.jpg";

  export default function Subscribe() {
    const [email, setEmail] = useState("");
    const { subs, loading, error } = useSubs();

    const submitHndl = async (e) => {
      e.preventDefault();
      try {
        await subs(email);
        alert("Subscription successful!");
        setEmail("");
      } catch (err) {
        console.log(err);
      }
    };

    if (loading)
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
          Loading...
        </div>
      );
    if (error)
      return (
        <div className="min-h-screen flex items-center justify-center text-red-500">
          Error: {error}
        </div>
      );
    return (
      <section className="relative w-full h-62.5 md:h-160.5 font-saira overflow-hidden -top-85 md:-top-30">
        <div className="absolute inset-0 -left-46 md:left-0 z-0">
          <img
            src={bgLamp}
            alt="Background CTA"
            className="h-full w-full object-cover md:object-[center_60%] object-right"
          />
          <div className="absolute inset-0 bg-black/30 md:bg-transparent"></div>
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
            onSubmit={submitHndl}
            className="absolute w-full px-6.25 md:px-0 md:w-139.5 right-0 md:right-auto md:left-190 top-42.5 md:top-72 flex items-center justify-end md:justify-start md:gap-0"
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
              className="ml-5 md:ml-2.5 w-26.25 md:w-38 h-10 md:h-15 bg-[#23262F] rounded-lg md:rounded-l-0 md:rounded-r-lg flex items-center justify-center transition-all hover:bg-opacity-90 disabled:opacity-70"
            >
              <span className="text-white text-[12px] md:text-[20px] font-semibold">
                {loading ? "..." : "Shop Now"}
              </span>
            </button>
          </form>
        </div>
      </section>
    );
  }
