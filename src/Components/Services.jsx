import React from 'react'
import { FaExpandAlt, FaLaptopCode } from 'react-icons/fa';
import { IoBuild } from 'react-icons/io5';

const Services = () => {
  // lets create an array of object for each services
const services = [
    {
        title: 'Smart Scheduling',
        description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum nesciunt explicabo quidem maiores praesentium deserunt tempora, corporis enim dolorem vero eaque libero voluptates ',
        icon: <FaLaptopCode />, 
    },
    {
        title: 'Voice-Powered Search',
        description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum nesciunt explicabo quidem maiores praesentium deserunt tempora, corporis enim dolorem vero eaque libero voluptates ',
        icon: <FaLaptopCode />, 
    },
    {
        title: 'Task Automation',
        description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum nesciunt explicabo quidem maiores praesentium deserunt tempora, corporis enim dolorem vero eaque libero voluptates .',
        icon: <FaLaptopCode />, 
    },
    {
        title: 'Smart Home Control',
        description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum nesciunt explicabo quidem maiores praesentium deserunt tempora, corporis enim dolorem vero eaque libero voluptates .',
        icon: <IoBuild />, 
    },
    {
        title: 'Email Marketing',
        description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum nesciunt explicabo quidem maiores praesentium deserunt tempora, corporis enim dolorem vero eaque libero voluptates .',
        icon: <FaLaptopCode />, 
    },
    {
        title: 'Copywriting',
        description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum nesciunt explicabo quidem maiores praesentium deserunt tempora, corporis enim dolorem vero eaque libero voluptates .',
        icon: <IoBuild />, 
    }
];
  return (
  <div className="p-4">
      {/* Section Title */}
      <div className="services">
        <h2 className="text-center text-4xl font-bold">Our Services</h2>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-16">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative bg-gray-800 p-14 rounded-lg shadow-md hover:-translate-y-1 transition-transform duration-300"
          >
            {/* Icon */}
            <div className="text-3xl mb-4 text-gray-100">{service.icon}</div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-gray-200">{service.title}</h3>

            {/* Description */}
            <p className="text-base text-gray-600 mt-2">{service.description}</p>

            {/* Expand Button */}
            <button className="absolute top-4 right-4 bg-[#04289c] text-white rounded-lg p-3 text-2xl hover:bg-gray-800 transition-colors">
              <FaExpandAlt />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Services