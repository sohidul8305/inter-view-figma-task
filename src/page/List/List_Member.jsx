import React from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';

const fetchTeam = async () => {
  const res = await axios.get('http://localhost:5000/team');
  return res.data;
};

const List_Member = () => {

  const { data: members = [], isLoading, refetch } = useQuery({
    queryKey: ['team'],
    queryFn: fetchTeam
  });

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "This member will be deleted!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#a3cf21',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete!'
    });

    if (result.isConfirmed) {
      await axios.delete(`http://localhost:5000/team/${id}`);

      Swal.fire({
        toast: true,
        icon: 'success',
        title: 'Member deleted',
        position: 'top-end',
        timer: 2000,
        showConfirmButton: false,
      });

      refetch();
    }
  };

  if (isLoading) {
    return <p className="text-center text-white mt-20">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-[#0b0e14] p-10 text-white">
      <h2 className="text-3xl font-bold mb-8 text-[#a3cf21]">
        Team Members
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {members.map(member => (
          <div
            key={member._id}
            className="bg-[#1a1c23] p-6 rounded-2xl border border-gray-700 shadow-lg"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />

            <h3 className="text-xl font-semibold text-center">
              {member.name}
            </h3>

            <p className="text-center text-gray-400">
              {member.role}
            </p>

            <p className="text-sm text-center mt-2">
              📞 {member.number}
            </p>

            <p className="text-sm text-center">
              ✉️ {member.email}
            </p>

            <div className="flex gap-3 mt-6">
         

              <button
                onClick={() => handleDelete(member._id)}
                className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List_Member;
