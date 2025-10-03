import React from "react";

const pricingPlans = [
  {
    name: "Basic",
    price: "$10.90",
    duration: "month",
    description: "Great Content, Limited Time",
    features: [
      "Feature 1",
      "Feature 2",
      "Feature 3",
      "Feature 4",
      "Feature 5",
      "Feature 6",
      "Feature 7",
    ],
  },
  {
    name: "Standard",
    price: "$40.99",
    duration: "month",
    description: "Great Content, Limited Time",
    features: [
      "Feature A",
      "Feature B",
      "Feature C",
      "Feature D",
      "Feature E",
      "Feature F",
      "Feature G",
    ],
  },
  {
    name: "Premium",
    price: "$60.99",
    duration: "month",
    description: "Great Content, Limited Time",
    features: [
      "Feature 1",
      "Feature 2",
      "Feature 3",
      "Feature 4",
      "Feature 5",
      "Feature 6",
      "Feature 7",
    ],
  },
];

const Pricing = () => {
  return (
    <div className="text-center py-12 px-6">
      {/* Title */}
      <h2 className="text-4xl font-bold mb-2">Pricing Plans</h2>
      <p className="text-lg text-white mb-10">
        Get all you need with these affordable plans tailored to suit your needs.
      </p>

      {/* Cards */}
      <div className="flex flex-col md:flex-row justify-center gap-6">
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className={`p-8 rounded-lg max-w-sm w-full transition-transform duration-300 hover:-translate-y-2 shadow ${
              index === 1
                ? "bg-gray-700 text-white"
                : "bg-gray-900 text-gray-800"
            }`}
          >
            {/* Plan Name */}
            <h3
              className={`text-2xl font-semibold mb-2 text-gray-400`}
            >
              {plan.name}
            </h3>

            {/* Price */}
            <p
              className={`text-5xl font-bold my-3 text-white`}
            >
              {plan.price}
              <span
                className={`text-base ml-1 text-white`}
              >
                /{plan.duration}
              </span>
            </p>

            {/* Description */}
            <p
              className={`text-lg mb-6 text-white`}
            >
              {plan.description}
            </p>

            {/* Features */}
            <ul className="list-none mb-6">
              {plan.features.map((feature, idx) => (
                <li
                  key={idx}
                  className={`text-lg my-2 text-white`}
                >
                  {feature}
                </li>
              ))}
            </ul>

            {/* Button */}
            <button
              className={`px-5 py-2 rounded font-bold transition-colors duration-300 bg-[#04289c]`}
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
