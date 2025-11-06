import React from 'react';
import PropTypes from 'prop-types';

const ProductCard = ({ name, price, description, imageUrl, onClick }) => {
  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 transform hover:scale-105 cursor-pointer"
      onClick={onClick}
      role="button"
      aria-label={`Buy ${name} for ${price}`}
    >
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-2">{name}</h2>
        <p className="text-gray-600 mb-2">{description}</p>
        <p className="text-xl font-semibold text-gray-900">${price}</p>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  description: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default ProductCard;