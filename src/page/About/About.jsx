import React from "react";
import Navbar from "../../Components/Navbar/Navbar"; // পাথটি আপনার ফোল্ডার স্ট্রাকচার অনুযায়ী চেক করে নিন
import { FaCheck, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const About = () => {
  // টিম মেম্বার ডাটা
  const teamMembers = [
    { 
      id: 1, 
      name: "Md Shofik Mirza", 
      role: "Full Stack Web Developer Specialist Backend and UI/UX Designer In Creative Hub IT Agency", 
      img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400" 
    },
    { 
      id: 2, 
      name: "Enam Fahim", 
      role: "Full Stack Web Developer Specialist Backend and UI/UX Designer In Creative Hub IT Agency", 
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" 
    },
    { 
      id: 3, 
      name: "MH Shofik",
      role: "Full Stack Web Developer Specialist Backend and UI/UX Designer In Creative Hub IT Agency",
      img: "https://i.ibb.co.com/21NcDhTv/image-202960-1748346756.webp"
    },
  ];

  return (
    <div className="bg-white font-sans overflow-x-hidden">
      
      {/* ================= 1. BANNER SECTION (নেভবারসহ) ================= */}
      <div className="relative w-full min-h-[500px] overflow-hidden">
        {/* Background Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)), url('https://images.unsplash.com/photo-1497366216548-37526070297c')` 
          }}
        ></div>

        {/* Navbar inside Banner */}
        <div className="absolute top-6 left-0 w-full z-50">
          <Navbar />
        </div>

        {/* Title & Breadcrumb */}
        <div className="relative flex flex-col items-center justify-center min-h-[500px] pt-32 text-white">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">About Us</h1>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/20">
            <span className="text-gray-300 font-medium">Home</span>
            <span className="text-blue-500 font-bold">/</span>
            <span className="text-blue-500 font-bold">About Us</span>
          </div>
        </div>
      </div>

      {/* ================= 2. MAIN ABOUT CONTENT (Image Overlap) ================= */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">About Us</span>
              <div className="h-0.5 w-10 bg-blue-600"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight">
              We're leading The Power <br /> Of Technology
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Harnessing innovation and cutting-edge technology, we deliver smart solutions that empower businesses, enhance productivity, and drive growth.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {["Best IT Solutions & Service", "Always Latest Technology", "24 Hour's Customer Service", "World Best Service"].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-bold text-gray-800">
                  <FaCheck className="text-blue-600" /> {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right Images Overlap */}
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800" 
              alt="Team" 
              className="rounded-3xl shadow-2xl border-4 border-white w-[85%] ml-auto"
            />
            <img
              src=""
              alt="Tech" 
              className="absolute -bottom-10 -left-4 w-[60%] rounded-3xl shadow-2xl border-[10px] border-white"
            />
          </div>
        </div>
      </section>

      {/* ================= 3. OUR TEAM SECTION ================= */}
      <section className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-0.5 w-8 bg-blue-600"></div>
                <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">Our Team Member</span>
              </div>
              <h2 className="text-4xl font-black text-[#0F172A]">
                Meet Our Experience <br /> Professional IT Employee
              </h2>
            </div>
            <div className="flex gap-3">
              <button className="w-12 h-12 rounded-full border border-blue-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all"><FaArrowLeft /></button>
              <button className="w-12 h-12 rounded-full border border-blue-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all"><FaArrowRight /></button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {teamMembers.map((member) => (
              <div key={member.id} className="group">
                <div className="overflow-hidden rounded-2xl mb-6 shadow-lg">
                  <img src={member.img} alt={member.name} className="w-full h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-2">{member.name}</h3>
                <p className="text-gray-500 text-xs font-semibold uppercase">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. STATS SECTION ================= */}
      <section className="bg-[#E9F7FA] py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { id: 1, label: "Winning award", value: "30+", icon: "🏆" },
            { id: 2, label: "Happy Client", value: "180+", icon: "👥" },
            { id: 3, label: "Complete project", value: "300+", icon: "⭐" },
            { id: 4, label: "Client review", value: "484+", icon: "🤝" },
          ].map((stat) => (
            <div key={stat.id} className="text-center group">
              <div className="w-24 h-24 bg-[#0F172A] text-white text-4xl flex items-center justify-center rounded-full mx-auto mb-6 border-8 border-white shadow-xl group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <h4 className="text-gray-600 font-bold mb-1">{stat.label}</h4>
              <p className="text-4xl font-black text-[#0F172A]">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 5. TESTIMONIAL SECTION ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">Testimonial</span>
              <div className="h-[2px] w-10 bg-blue-600"></div>
            </div>
            <h2 className="text-4xl font-black text-[#0F172A]">Our Client's Review About Us</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { id: 1, country: "China", img: "https://randomuser.me/api/portraits/men/32.jpg" },
              { id: 2, country: "Canada", img: "https://randomuser.me/api/portraits/men/44.jpg" },
              { id: 3, country: "USA", img: "https://randomuser.me/api/portraits/men/62.jpg" }
            ].map((item) => (
              <div key={item.id} className="bg-white p-8 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-gray-50">
                <p className="text-gray-600 italic mb-8 leading-relaxed">
                  "CreativeHubIT transformed our ideas into a modern digital platform. Their timely delivery and professional approach exceeded our expectations."
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <img src={item.img} alt="client" className="w-16 h-12 object-cover rounded-lg shadow-md" />
                    <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase">{item.country}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F172A] text-sm">Li Wei, Shanghai</h4>
                    <p className="text-blue-600 text-xs font-bold uppercase">CEO</p>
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

export default About;