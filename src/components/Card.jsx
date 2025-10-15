import React from 'react';

const Card = ({ icon: Icon, imageSrc, title, text, bgColor = "bg-white" }) => {
  return (
    <div
      className={`${bgColor} rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center h-full`}
    >
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
          imageSrc ? "w-full h-50 object-cover" : "bg-blue-100"
        }`}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={title} // Use title as fallback alt text
            className="w-full h-full object-cover"
          />
        ) : Icon ? (
          <Icon className="w-6 h-6 text-blue-600" />
        ) : null}
      </div>
      <div className='p-6'>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 flex-1 text-left">{text}</p>
      </div>
    </div>
  );
};

export default Card;
