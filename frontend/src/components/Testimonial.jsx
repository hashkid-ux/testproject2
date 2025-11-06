import React from 'react';
import PropTypes from 'prop-types';

const Testimonial = ({ name, location, content, imageUrl, altText }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 max-w-md mx-auto text-center relative overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out">
      <img
        src={imageUrl}
        alt={altText}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />
      <p className="text-gray-700 text-sm md:text-base italic mb-4">
        &quot;{content}&quot;
      </p>
      <div className="flex flex-col items-center">
        <h3 className="text-gray-900 text-lg md:text-xl font-semibold mb-1">
          {name}
        </h3>
        <p className="text-gray-600 text-sm md:text-base">
          {location}
        </p>
      </div>
      <svg
        className="absolute bottom-0 left-0 w-full h-16 text-gray-100"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polygon points="0,100 100,100 0,0" />
      </svg>
    </div>
  );
};

Testimonial.propTypes = {
  name: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  altText: PropTypes.string.isRequired,
};

export default Testimonial;