import React from 'react';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Website Development",
      description: "Custom, responsive, and high-performance websites built with modern technologies.",
      icon: "🌐",
      bgColor: "bg-blue-50",
    },
    {
      id: 2,
      title: "Web3 & Blockchain",
      description: "Next-generation decentralized solutions for the future of the internet.",
      icon: "🔗",
      bgColor: "bg-purple-50",
    },
    {
      id: 3,
      title: "Mobile App Development",
      description: "Feature-rich, scalable mobile applications for both iOS and Android platforms.",
      icon: "📱",
      bgColor: "bg-yellow-50",
    },
    {
      id: 4,
      title: "UI/UX Design",
      description: "Creative and user-centric designs that provide an exceptional digital experience.",
      icon: "🎨",
      bgColor: "bg-pink-50",
    },
    {
      id: 5,
      title: "Digital Marketing",
      description: "Result-driven strategies to grow your brand and reach the right audience online.",
      icon: "🚀",
      bgColor: "bg-green-50",
    },
    {
      id: 6,
      title: "Cyber Security",
      description: "Advanced security solutions to protect your business data and digital assets.",
      icon: "🛡️",
      bgColor: "bg-cyan-50",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-[2px] bg-blue-600"></div>
            <span className="text-blue-600 font-bold tracking-[0.2em] text-xs uppercase">
              Latest Service
            </span>
            <div className="w-12 h-[2px] bg-blue-600"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            Explore Our Best Premium <br /> Quality Service
          </h2>
        </div>

        {/* Services Cards Grid - 3 columns on large screens, 2 on tablets, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((service) => (
            <div
              key={service.id}
              className={`${service.bgColor} p-10 rounded-[45px] border border-transparent hover:border-white hover:shadow-2xl transition-all duration-500 group flex flex-col items-center text-center`}
            >
              {/* Icon Container with Hover Animation */}
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 shadow-sm text-4xl group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-500 text-md leading-relaxed mb-8 px-2">
                {service.description}
              </p>

              {/* Action Button - Figma Style Circle */}
              <div className="mt-auto">
                <div className="w-12 h-12 border-2 border-slate-200 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300 cursor-pointer">
                  <span className="text-xl font-bold">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;