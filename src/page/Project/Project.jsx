import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { FaExternalLinkAlt, FaGithub, FaArrowRight } from "react-icons/fa";

const fetchProjects = async () => {
  const res = await axios.get("http://localhost:5000/api/projects");
  return res.data;
};

const Project = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const { data: projects, isLoading, isError } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0e14] text-[#a3cf21]">
        Loading projects...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0e14] text-red-500">
        Failed to load projects.
      </div>
    );
  }

  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#0b0e14] min-h-screen pt-48 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-[#a3cf21] uppercase tracking-widest font-bold mb-2">
              Our Work
            </h2>
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              Latest <span className="text-[#a3cf21]">Projects</span>
            </h1>
          </div>

          {/* CATEGORY FILTER */}
          <div className="flex gap-4 flex-wrap text-gray-400">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`uppercase text-xs tracking-widest px-3 py-2 rounded-full border transition
                  ${
                    activeCategory === cat
                      ? "border-[#a3cf21] text-[#a3cf21]"
                      : "border-gray-700 hover:border-[#a3cf21] hover:text-[#a3cf21]"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* LIVE LINKS (ONLY FOR ALL) */}
        {activeCategory === "All" && (
          <div className="mb-14 bg-[#1a1c23] p-6 rounded-2xl border border-gray-800">
            <h3 className="text-lg font-bold text-[#a3cf21] mb-4">🔗 Live Project Links</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {projects.map((p) => (
                <a
                  key={p._id}
                  href={p.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-[#a3cf21] underline"
                >
                  <FaExternalLinkAlt className="text-sm" />
                  {p.title}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.map((project) => (
            <div
              key={project._id}
              className="group bg-[#1a1c23] rounded-[40px] overflow-hidden border border-gray-800 hover:border-[#a3cf21]/50 transition"
            >
              {/* IMAGE */}
              <img
                src={project.image}
                alt={project.title}
                className="h-[350px] w-full object-cover opacity-90 group-hover:opacity-100 transition"
              />

              {/* CONTENT */}
              <div className="p-8">
                <span className="text-xs uppercase text-[#a3cf21] font-bold">{project.category}</span>
                <h3 className="text-2xl font-bold text-white mt-2">{project.title}</h3>
                <p className="text-gray-400 mt-3 italic line-clamp-2">"{project.description}"</p>

                <div className="flex justify-between items-center mt-8">
                  <div className="flex gap-4">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#a3cf21] hover:text-black transition"
                    >
                      <FaExternalLinkAlt />
                    </a>

                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#a3cf21] hover:text-black transition"
                      >
                        <FaGithub />
                      </a>
                    )}
                  </div>

                  <button className="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest hover:gap-4 transition">
                    View Case Study <FaArrowRight className="text-[#a3cf21]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Project;
