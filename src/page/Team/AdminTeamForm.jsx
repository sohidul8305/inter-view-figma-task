import React, { useState } from 'react';
import axios from 'axios';
import { FaUserPlus, FaImage, FaLink, FaBriefcase } from 'react-icons/fa';
import Swal from 'sweetalert2';


const AdminTeamForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        role: '',
        image: '',
        email: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      'http://localhost:5000/api/team',
      formData
    );

    if (response.data.insertedId) {
      Swal.fire({
        icon: 'success',
        title: 'Saved Successfully!',
        text: 'Team member has been added to database.',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end',
        background: '#1a1c23',
        color: '#a3cf21'
      });

      setFormData({
        name: '',
        role: '',
        image: '',
        facebook: '',
        linkedin: '',
        email: ''
      });
    }
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops!',
      text: 'Failed to save data. Please try again.',
      confirmButtonColor: '#a3cf21',
      background: '#1a1c23',
      color: '#fff'
    });

    console.error(error);
  }
};


    return (
        <div className="bg-[#0b0e14] min-h-screen flex items-center justify-center px-6 py-20">
            <div className="w-full max-w-2xl bg-[#1a1c23] p-10 rounded-[30px] shadow-2xl border border-gray-800">
                <div className="text-center mb-10">
                    <h2 className="text-[#a3cf21] text-3xl font-bold flex items-center justify-center gap-3">
                        <FaUserPlus /> Add Team Member
                    </h2>
                    <p className="text-gray-400 mt-2">Enter details to save in Database</p>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                        <label className="text-gray-400 text-xs uppercase tracking-widest">Full Name</label>
                        <div className="relative">
                            <input name="name" value={formData.name} onChange={handleChange} required
                                className="w-full bg-[#242730] text-white p-4 rounded-xl border border-gray-700 focus:border-[#a3cf21] outline-none transition" />
                        </div>
                    </div>

                    {/* Role */}
                    <div className="space-y-2">
                        <label className="text-gray-400 text-xs uppercase tracking-widest">Job Role</label>
                        <input name="role" value={formData.role} onChange={handleChange} required
                            className="w-full bg-[#242730] text-white p-4 rounded-xl border border-gray-700 focus:border-[#a3cf21] outline-none transition" />
                    </div>

                    {/* Image URL */}
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-gray-400 text-xs uppercase tracking-widest">Image Link (URL)</label>
                        <input name="image" value={formData.image} onChange={handleChange} required placeholder="https://..."
                            className="w-full bg-[#242730] text-white p-4 rounded-xl border border-gray-700 focus:border-[#a3cf21] outline-none transition" />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <label className="text-gray-400 text-xs uppercase tracking-widest">Email Address</label>
                        <input name="email" value={formData.email} onChange={handleChange}
                            className="w-full bg-[#242730] text-white p-4 rounded-xl border border-gray-700 focus:border-[#a3cf21] outline-none transition" />
                    </div>

                {/* Phone Number */}
<div className="space-y-2">
  <label className="text-gray-400 text-xs uppercase tracking-widest">
    Phone Number
  </label>
  <input
    name="number"
    type="tel"
    value={formData.number}
    onChange={handleChange}
    placeholder="01XXXXXXXXX"
    className="w-full bg-[#242730] text-white p-4 rounded-xl border border-gray-700 focus:border-[#a3cf21] outline-none transition"
  />
</div>


                    {/* Submit Button */}
                    <div className="md:col-span-2 mt-6">
                        <button type="submit" 
                            className="w-full bg-[#a3cf21] text-black font-bold py-4 rounded-xl hover:bg-white transition-all shadow-lg flex items-center justify-center gap-2">
                            SAVE TO DATABASE
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminTeamForm;