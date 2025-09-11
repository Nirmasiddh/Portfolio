import React from 'react';

const ProjectCard = ({ title, main, image, demoLink, codeLink }) => {
  return (
    // Added Tailwind CSS classes for the hover effect
    <div className="p-3 md:p-6 flex flex-col w-80 bg-[#0c0e19] shadow-xl shadow-slate-900 rounded-2xl transform transition-transform duration-300 hover:scale-105 hover:-translate-y-1">
      {/* Project Image */}
      {image && (
        <img
          className="p-4 w-full h-30 object-cover rounded-xl"
          src={image}
          alt={title}
        />
      )}

      {/* Title */}
      <h3 className="px-4 text-xl md:text-2xl font-bold leading-normal">
        {title}
      </h3>

      {/* Description */}
      <p className="px-4 text-sm md:text-md leading-tight py-2 text-gray-300">
        {main}
      </p>

      <div className="mt-2 p-2 md:p-4 flex gap-2 md:gap-4">
        <button className="md:mt-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
          Demo
        </button>
        {codeLink && (
          <a
            href={codeLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="md:mt-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
              Source Code
            </button>
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;