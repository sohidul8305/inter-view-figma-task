import React from 'react';
import Navbar from "../../Components/Navbar/Navbar"; // আপনার পাথ অনুযায়ী চেক করুন
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
    return (
        <div className="bg-white font-sans overflow-x-hidden">
            
            {/* ================= 1. BANNER SECTION (নেভবারসহ) ================= */}
            <div className="relative w-full min-h-[500px] overflow-hidden">
                {/* Background Overlay - এখানে আপনার পছন্দের ইমেজ লিঙ্ক দিন */}
                <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ 
                        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)), url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2074')` 
                    }}
                ></div>

                {/* Navbar inside Banner */}
                <div className="absolute top-6 left-0 w-full z-50">
                    <Navbar />
                </div>

                {/* Title & Breadcrumb */}
                <div className="relative flex flex-col items-center justify-center min-h-[500px] pt-32 text-white">
                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">Contact Us</h1>
                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/20">
                        <span className="text-gray-300 font-medium">Home</span>
                        <span className="text-blue-500 font-bold">/</span>
                        <span className="text-blue-500 font-bold">Contact Us</span>
                    </div>
                </div>
            </div>

            {/* ================= 2. CONTACT INFO CARDS ================= */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white p-10 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-gray-50 text-center group hover:bg-blue-600 transition-all duration-300">
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white transition-all">
                            <FaPhoneAlt size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#0F172A] mb-2 group-hover:text-white">Call Us</h3>
                        <p className="text-gray-500 group-hover:text-blue-100">+880 1234 567890</p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-10 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-gray-50 text-center group hover:bg-blue-600 transition-all duration-300">
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white transition-all">
                            <FaEnvelope size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#0F172A] mb-2 group-hover:text-white">Email Us</h3>
                        <p className="text-gray-500 group-hover:text-blue-100">info@creativehub.com</p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-10 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-gray-50 text-center group hover:bg-blue-600 transition-all duration-300">
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white transition-all">
                            <FaMapMarkerAlt size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#0F172A] mb-2 group-hover:text-white">Our Office</h3>
                        <p className="text-gray-500 group-hover:text-blue-100">Dhaka, Bangladesh</p>
                    </div>
                </div>
            </section>

            {/* ================= 3. CONTACT FORM SECTION ================= */}
            <section className="bg-slate-50 py-24">
                <div className="max-w-4xl mx-auto px-6 bg-white p-12 rounded-3xl shadow-xl">
                    <div className="text-center mb-10">
                        <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">Send Message</span>
                        <h2 className="text-4xl font-black text-[#0F172A] mt-2">Have Any Questions?</h2>
                    </div>
                    
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500" />
                        <input type="email" placeholder="Your Email" className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500" />
                        <input type="text" placeholder="Subject" className="w-full md:col-span-2 px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500" />
                        <textarea placeholder="Your Message" rows="5" className="w-full md:col-span-2 px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500"></textarea>
                        
                        <div className="md:col-span-2 text-center">
                            <button className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#0F172A] transition-all shadow-lg shadow-blue-200">
                                Send Message Now
                            </button>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Contact;