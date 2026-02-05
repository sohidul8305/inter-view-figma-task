import React, { useState, useEffect } from 'react';
import {
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook,
  FaInstagram, FaWhatsapp, FaPaperPlane, FaDirections, FaGlobeAsia, FaInfoCircle
} from "react-icons/fa";
import { 
  MdOutlineEmail, MdLocationPin, MdAccessTimeFilled, 
  MdZoomIn, MdZoomOut 
} from "react-icons/md";
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const bangladeshDistricts = [
  { id: 1, name: "Dhaka", bnName: "ঢাকা", position: [23.8103, 90.4125], division: "Dhaka", description: "The capital and largest city of Bangladesh." },
  { id: 2, name: "Chattogram", bnName: "চট্টগ্রাম", position: [22.3569, 91.7832], division: "Chattogram", description: "The main seaport and second largest city." },
  { id: 3, name: "Rajshahi", bnName: "রাজশাহী", position: [24.3745, 88.6042], division: "Rajshahi", description: "The Silk City and education hub." },
  { id: 4, name: "Khulna", bnName: "খুলনা", position: [22.8456, 89.5403], division: "Khulna", description: "Gateway to the Sundarbans." },
  { id: 5, name: "Sylhet", bnName: "সিলেট", position: [24.8949, 91.8687], division: "Sylhet", description: "City of tea gardens and shrines." },
  { id: 6, name: "Barishal", bnName: "বরিশাল", position: [22.7010, 90.3535], division: "Barishal", description: "The Venice of the East." },
  { id: 7, name: "Rangpur", bnName: "রংপুর", position: [25.7439, 89.2752], division: "Rangpur", description: "Major agricultural center in the North." },
  { id: 8, name: "Mymensingh", bnName: "ময়মনসিংহ", position: [24.7471, 90.4203], division: "Mymensingh", description: "Center of education and culture." },
];

const MapControls = () => {
  const map = useMap();
  return (
    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
      <button onClick={() => map.zoomIn()} className="bg-white p-3 rounded-xl shadow-lg hover:bg-gray-100 transition"><MdZoomIn className="text-xl" /></button>
      <button onClick={() => map.zoomOut()} className="bg-white p-3 rounded-xl shadow-lg hover:bg-gray-100 transition"><MdZoomOut className="text-xl" /></button>
    </div>
  );
};

const Contact = () => {
  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    });
  }, []);

  return (
    <div className="bg-[#f8f9fa] font-sans min-h-screen">
      
{/* 1. HERO BANNER */}
<section className="relative bg-[#0b0e14] pb-24 px-6 overflow-hidden">
  
  <div className="absolute top-8 left-0 w-full z-50">
  </div>


  <div className="max-w-7xl mx-auto flex flex-col items-center text-center pt-48 md:pt-52">
    <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-widest">
      CONTACT US
    </h1>
    
    <div className="flex flex-wrap justify-center gap-6 mb-12">
      {[FaEnvelope, FaGlobeAsia, FaPhoneAlt, FaDirections, FaInfoCircle].map((Icon, i) => (
        <div key={i} className="w-14 h-14 rounded-full border border-gray-600 flex items-center justify-center bg-white/5 hover:bg-[#a3cf21] transition-all cursor-pointer">
          <Icon className="text-white text-xl" />
        </div>
      ))}
    </div>
  </div>
</section>

      {/* 2. CONTACT INFO CARDS */}
      <section className="max-w-7xl mx-auto px-6 -mt-12 mb-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: <MdLocationPin />, title: "Address", text: "Uttara Sector 03, Dhaka" },
            { icon: <FaPhoneAlt />, title: "Phone", text: "+880 1627 204348" },
            { icon: <MdOutlineEmail />, title: "Email", text: "info@creativehub.com" },
            { icon: <MdAccessTimeFilled />, title: "Hours", text: "Sun - Thu, 9AM - 6PM" }
          ].map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform border-b-4 border-[#a3cf21]">
              <div className="text-3xl text-blue-600 mb-4">{item.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FORM SECTION */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="bg-[#1a1c23] rounded-[30px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-2/5 p-12 bg-[#242730] text-white relative">
            <h2 className="text-3xl font-bold mb-2">Contact <span className="text-[#a3cf21]">Information</span></h2>
            <p className="text-gray-400 mb-10">Say something to start a live chat!</p>
            <div className="space-y-8">
              <div className="flex items-center gap-4"><FaPhoneAlt className="text-[#a3cf21]" /> <span>+880 1627 204348</span></div>
              <div className="flex items-center gap-4"><FaEnvelope className="text-[#a3cf21]" /> <span>molshakil@gmail.com</span></div>
              <div className="flex items-center gap-4"><FaMapMarkerAlt className="text-[#a3cf21]" /> <span>Dhaka, Uttara, Sector #03</span></div>
            </div>
            <div className="flex gap-5 mt-20">
              <FaFacebook className="cursor-pointer hover:text-[#a3cf21]" />
              <FaWhatsapp className="cursor-pointer hover:text-[#a3cf21]" />
              <FaInstagram className="cursor-pointer hover:text-[#a3cf21]" />
            </div>
          </div>

          <div className="lg:w-3/5 p-12">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="border-b border-gray-700 pb-2">
                <label className="text-[10px] text-gray-400 block uppercase">First Name</label>
                <input type="text" className="bg-transparent w-full text-white outline-none" />
              </div>
              <div className="border-b border-gray-700 pb-2">
                <label className="text-[10px] text-gray-400 block uppercase">Last Name</label>
                <input type="text" className="bg-transparent w-full text-white outline-none" />
              </div>
              <div className="md:col-span-2 border-b border-gray-700 pb-2">
                <label className="text-[10px] text-gray-400 block uppercase">Email</label>
                <input type="email" className="bg-transparent w-full text-white outline-none" />
              </div>
              <div className="md:col-span-2 border-b border-gray-700 pb-2">
                <label className="text-[10px] text-gray-400 block uppercase">Message</label>
                <textarea className="bg-transparent w-full text-white outline-none h-20 resize-none"></textarea>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button type="button" className="bg-[#a3cf21] text-black px-10 py-3 rounded-xl font-bold hover:bg-white transition-all flex items-center gap-2">
                  Send Message <FaPaperPlane />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 4. MAP SECTION */}
      <section className="w-full h-[500px] border-t border-gray-200">
        <MapContainer center={[23.6850, 90.3563]} zoom={7} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <MapControls />
          {bangladeshDistricts.map(district => (
            <Marker key={district.id} position={district.position}>
              <Popup>{district.bnName}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </section>
    </div>
  );
};

export default Contact;