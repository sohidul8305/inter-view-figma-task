import React from "react";
import Navbar from "../Navbar";

const Banner = () => {
  const services = [
    { id: 1, title: "Web Development", icon: "🌐", bgColor: "bg-[#F0F7FF]" },
    { id: 2, title: "UI/UX Design", icon: "🎨", bgColor: "bg-[#FDF2F8]" },
    { id: 3, title: "Mobile Apps", icon: "📱", bgColor: "bg-[#FFF7ED]" },
    { id: 4, title: "Digital Marketing", icon: "📈", bgColor: "bg-[#F0FDF4]" },
    { id: 5, title: "Cloud Services", icon: "☁️", bgColor: "bg-[#F5F3FF]" },
    { id: 6, title: "Cyber Security", icon: "🛡️", bgColor: "bg-[#FFF1F2]" },
  ];

  return (
    <div className="w-full overflow-hidden">
      {/* ================= HERO ================= */}
      <section className="relative bg-[hsl(204,94%,94%)] min-h-screen">
        <div className="absolute top-4 md:top-6 w-full z-50">
          <Navbar />
        </div>

        <div className="min-h-screen flex items-center pt-32 md:pt-36">
          <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* LEFT */}
            <div className="space-y-6 text-center lg:text-left">
              <span className="inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                Smart Solutions
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-slate-900 leading-tight">
                We're The Best Tech Leading <br />
                <span className="text-blue-700">Company In Bangladesh</span>
              </h1>

              <p className="text-gray-600 max-w-xl mx-auto lg:mx-0">
                We help businesses grow with modern websites, mobile apps,
                Web3 solutions, and premium UI/UX design.
              </p>

              <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-full font-bold transition">
                Start Your Project →
              </button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center lg:justify-end">
              <img
                src="/src/assets/loan2.jpg"
                alt="Banner"
                className="w-full max-w-[480px] md:max-w-[520px] rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-16 sm:py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <p className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2">
              Latest Service
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
              Explore Our Best Premium <br className="hidden sm:block" />
              Quality Service
            </h2>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className={`${service.bgColor} p-8 md:p-10 rounded-3xl text-center hover:shadow-xl transition`}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full mx-auto flex items-center justify-center text-3xl mb-6">
                  {service.icon}
                </div>

                <h3 className="text-xl md:text-2xl font-bold mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  Harnessing innovation and cutting-edge technology, we deliver
                  smart solutions.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banner;
