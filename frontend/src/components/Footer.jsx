import React from 'react';
import PropTypes from 'prop-types';

const Footer = ({ socialLinks, contactInfo, copyright }) => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-8 md:mb-0">
          <h2 className="text-xl font-bold mb-2">Contact Us</h2>
          <ul className="list-none text-gray-400">
            {contactInfo.map((info, index) => (
              <li key={index} className="mb-2">
                {info.icon} {info.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="mb-8 md:mb-0">
          <h2 className="text-xl font-bold mb-2">Follow Us</h2>
          <ul className="list-none flex space-x-4">
            {socialLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition duration-300"
                  aria-label={`Follow us on ${link.name}`}
                >
                  {link.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2">Newsletter</h2>
          <p className="text-gray-400 mb-4">Subscribe to our newsletter</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="bg-gray-800 text-white px-4 py-2 rounded-l focus:outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-r hover:bg-blue-700 transition duration-300"
              aria-label="Subscribe to newsletter"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="text-center mt-8 text-gray-500">
        <p>{copyright}</p>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
      icon: PropTypes.element.isRequired,
    })
  ).isRequired,
  contactInfo: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string.isRequired,
      icon: PropTypes.element.isRequired,
    })
  ).isRequired,
  copyright: PropTypes.string.isRequired,
};

export default Footer;