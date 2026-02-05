import React from "react";
import { FaCheck } from "react-icons/fa";

const Aboutus = () => {
  const testimonials = [
    {
      id: 1,
      country: "China",
      name: "Li Wei, Shanghai",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=60&fit=crop",
    },
    {
      id: 2,
      country: "Canada",
      name: "Li Wei, Shanghai",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=60&fit=crop",
    },
    {
      id: 3,
      country: "USA",
      name: "Li Wei, Shanghai",
      img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=60&fit=crop",
    },
  ];

  return (
    <div className="bg-white">
      <section className="max-w-7xl mx-auto px-4 py-20">
        {/* ================= ABOUT SECTION ================= */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT IMAGE */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="Team Working"
              className="rounded-lg w-full object-cover"
            />

            {/* EXPERIENCE BADGE */}
            <div className="absolute -right-8 top-10 bg-lime-400 text-black rounded-full w-40 h-40 flex flex-col items-center justify-center shadow-lg border-4 border-white">
              <h2 className="text-2xl font-bold">07 Year's</h2>
              <p className="text-[10px] uppercase font-bold text-center px-2">
                years of experiences <br /> in this industry
              </p>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <p className="text-blue-600 font-semibold mb-2 uppercase tracking-wider">
              ABOUT US
            </p>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4 text-gray-900">
              We're leading The Power <br /> Of Technology
            </h2>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Harnessing innovation and cutting-edge technology, we deliver smart
              solutions that empower businesses, enhance productivity, and drive
              growth. Our expertise transforms ideas into digital realities,
              shaping the future while connecting people, processes, and
              possibilities seamlessly.
            </p>

            {/* FEATURES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium">
              {[
                "Best IT Solutions & Service",
                "Always Latest Technology",
                "24 Hour's Customer Service",
                "World Best Service",
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <FaCheck className="text-blue-600" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= PORTFOLIO SECTION ================= */}
        <div className="text-center mt-32">
          <p className="text-blue-600 font-semibold uppercase mb-2 tracking-widest">
            LATEST LIVE PROJECT
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Latest completed tech <br /> Portfolio showcase
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          {/* PROJECT CARD 1 */}
          <div className="group border rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white">
            <div className="overflow-hidden">
              <img
                src="https://i.ibb.co.com/ccJqbFXv/Screenshot-2026-02-05-103216.png"
                alt="Project"
                className="w-full group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <a
                href="https://tenstagematrix.com/"
                className="text-blue-600 text-sm font-medium hover:underline block mb-3"
                target="_blank"
                rel="noreferrer"
              >
                https://tenstagematrix.com/
              </a>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                A decentralized blockchain-integrated platform empowering
                community-driven donations, ensuring security, and efficient
                resource distribution for sustainable impact.
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-blue-700 transition">
                  Click Here →
                </button>
                <button className="border border-gray-300 text-gray-600 px-5 py-2 rounded-full text-xs font-bold hover:bg-gray-50">
                  Client Location From China
                </button>
              </div>
            </div>
          </div>

          {/* PROJECT CARD 2 */}
          <div className="group border rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white">
            <div className="overflow-hidden">
              <img
                src="https://i.ibb.co.com/WJq63wJ/Screenshot-2026-02-05-103515.png"
                alt="Project"
                className="w-full group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <a
                href="https://worldmerket.com/"
                className="text-blue-600 text-sm font-medium hover:underline block mb-3"
                target="_blank"
                rel="noreferrer"
              >
                https://worldmerket.com/
              </a>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Trade Binary Options with confidence. Join thousands of traders on
                our advanced platform. Start with as little as $1 and earn up to
                95% profit on successful trades.
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-blue-700 transition">
                  Click Here →
                </button>
                <button className="border border-gray-300 text-gray-600 px-5 py-2 rounded-full text-xs font-bold hover:bg-gray-50">
                  Client Location From Canada
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================= TESTIMONIAL SECTION ================= */}
        <div className="mt-32">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-blue-600 font-bold tracking-widest text-sm uppercase">
                Testimonial
              </span>
              <div className="h-0.5 w-8 bg-blue-600"></div>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 leading-tight">
              Our Client's Review <br /> About Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <p className="text-gray-600 italic mb-8 leading-relaxed">
                  "CreativeHubIT transformed our ideas into a modern digital
                  platform. Their timely delivery and professional approach
                  exceeded our expectations."
                </p>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-20 h-12 object-cover rounded-lg mb-1 border border-gray-200"
                    />
                    <span className="text-[10px] font-bold text-gray-800 block uppercase">
                      {item.country}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">
                      {item.name}
                    </h4>
                    <p className="text-blue-600 text-[10px] font-bold uppercase tracking-wider">
                      CEO
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Aboutus;