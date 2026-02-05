import React from "react";
import { FaCheck } from "react-icons/fa";

const Services = () => {
  const testimonials = [
    {
      id: 1,
      country: "China",
      name: "Li Wei, Shanghai",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120",
    },
    {
      id: 2,
      country: "Canada",
      name: "Alex Brown, Toronto",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120",
    },
    {
      id: 3,
      country: "USA",
      name: "John Smith, NY",
      img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120",
    },
  ];

  return (
    <div className="bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">

        {/* ================= ABOUT ================= */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="Team"
              className="rounded-xl w-full object-cover"
            />

            <div className="absolute right-4 sm:-right-6 top-6 sm:top-10 bg-lime-400 rounded-full w-28 h-28 sm:w-36 sm:h-36 flex flex-col items-center justify-center border-4 border-white shadow-lg">
              <h2 className="text-xl sm:text-2xl font-bold">07+</h2>
              <p className="text-[9px] sm:text-[10px] text-center font-bold uppercase">
                Years of <br /> Experience
              </p>
            </div>
          </div>

          <div className="text-center lg:text-left">
            <p className="text-blue-600 font-semibold uppercase tracking-widest mb-2">
              About Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              We're leading The Power <br className="hidden sm:block" />
              Of Technology
            </h2>
            <p className="text-gray-600 mb-6">
              Harnessing innovation and cutting-edge technology, we deliver
              smart solutions that empower businesses and drive growth.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                "Best IT Solutions & Service",
                "Always Latest Technology",
                "24 Hour's Customer Service",
                "World Best Service",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 justify-center lg:justify-start">
                  <FaCheck className="text-blue-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= PORTFOLIO ================= */}
        <div className="text-center mt-24">
          <p className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2">
            Latest Live Project
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Latest Completed Tech <br className="hidden sm:block" />
            Portfolio Showcase
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 mt-12">
          {[
            {
              link: "https://tenstagematrix.com/",
              desc: "Blockchain-integrated platform empowering community-driven donations.",
              location: "China",
              img: "https://i.ibb.co.com/ccJqbFXv/Screenshot-2026-02-05-103216.png",
            },
            {
              link: "https://worldmerket.com/",
              desc: "Advanced trading platform trusted by thousands of global traders.",
              location: "Canada",
              img: "https://i.ibb.co.com/WJq63wJ/Screenshot-2026-02-05-103515.png",
            },
          ].map((item, i) => (
            <div key={i} className="border rounded-xl overflow-hidden hover:shadow-xl transition">
              <img src={item.img} alt="Project" className="w-full" />
              <div className="p-6">
                <a href={item.link} className="text-blue-600 text-sm font-semibold hover:underline block mb-3">
                  {item.link}
                </a>
                <p className="text-gray-600 text-sm mb-6">{item.desc}</p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-xs font-bold">
                    Visit Project →
                  </button>
                  <button className="border px-5 py-2 rounded-full text-xs font-bold text-gray-600">
                    Client From {item.location}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= TESTIMONIAL ================= */}
        <div className="mt-24">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12">
            Our Client’s Review <br /> About Us
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <div key={item.id} className="p-8 border rounded-xl shadow-sm hover:shadow-md transition">
                <p className="text-gray-600 italic mb-8">
                  "CreativeHubIT transformed our ideas into a modern digital platform.
                  Highly professional and reliable team."
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-14 h-14 rounded-lg object-cover border"
                  />
                  <div>
                    <h4 className="font-bold text-sm">{item.name}</h4>
                    <p className="text-blue-600 text-[10px] font-bold uppercase">
                      CEO · {item.country}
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

export default Services;
