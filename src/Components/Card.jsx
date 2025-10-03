import React from "react";
import {
  FcDocument,
  FcIdea,
  FcPositiveDynamic,
} from "react-icons/fc";

const Card = () => {
  return (
    <section className="text-center py-12 px-6 mt-40" id="features">
      {/* Heading */}
      <h2 className="text-4xl font-bold mb-4 mt-6">What Makes Our AI Assistant Different</h2>
      <p className="text-lg text-gray-600 mb-12">
        Our Process From Concept to Content Success
      </p>

      {/* Cards Container */}
      <div className="flex flex-wrap justify-center gap-8">
        {/* Discovery & Strategy */}
        <div className="bg-gray-800 p-6 rounded-xl text-center w-80 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
          <FcIdea className="text-6xl mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-3">Natural Conversations</h3>
          <p className="text-gray-600 text-base">
            We start by getting to know your brand, goals, and audience. Through
            in-depth discussions and research, we build a tailored content
            strategy that aligns with your vision and targets measurable
            outcomes.
          </p>
        </div>

        {/* Content Creation */}
        <div className="bg-gray-800 p-6 rounded-xl text-center w-80 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
          <FcDocument className="text-6xl mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-3">Personalized Assistance</h3>
          <p className="text-gray-600 text-base">
            Once we have a plan, our creative team goes to work. From drafting
            engaging articles and social media posts to designing visuals, we
            create quality content that resonates with your audience and your
            brand’s voice.
          </p>
        </div>

        {/* Review & Optimization */}
        <div className="bg-gray-800 p-6 rounded-xl text-center w-80 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
          <FcPositiveDynamic className="text-6xl mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-3">Seamless Integration</h3>
          <p className="text-gray-600 text-base">
            Content performance matters. We continuously review, measure, and
            refine your content to ensure it’s driving results. Through
            analytics and feedback, we make adjustments to maximize engagement
            and conversion.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Card;
