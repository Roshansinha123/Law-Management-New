import React from "react";
import editImg from "../../assets/images/component.png";

const AboutUsView = ({ onEdit }) => {
  return (
    <div className="bg-[#FAFAFA] min-h-screen p-6">
      {/* Breadcrumb */}
      <div className="mb-4 text-gray-600 text-sm">
        <span className="font-semibold">Settings</span> &gt;{" "}
        <span className="font-semibold">About Us</span>
      </div>

      {/* Edit Heading with Edit Button */}
      <div className="flex justify-between items-center mb-4">
        <div className="text-lg font-semibold">✏️ Edit</div>
        <button
          onClick={onEdit}
          className="bg-[#2B4B65] text-white px-4 py-2 rounded hover:bg-[#1f3a4d]"
        >
          Edit Content
        </button>
      </div>

      {/* About content box */}
      <div className="border border-blue-400 bg-white p-6 rounded shadow-md flex flex-col lg:flex-row gap-8">
        {/* Text */}
        <div className="flex-1 text-gray-700 text-sm space-y-3">
          <p>
            We are a team of creative visionaries and dedicated professionals,
            deeply committed to the art and science of designing extraordinary
            digital experiences. With a focus on mobile applications and website
            design, we specialize in turning complex ideas into elegant,
            functional, and visually stunning realities.
          </p>
          <p>
            Our mission is to empower businesses and individuals by crafting
            designs that are not only aesthetically captivating but also
            intuitively user-friendly and purpose–driven.
          </p>
          <p>
            At the heart of our process lies an unwavering commitment to
            excellence and innovation. We begin every project by immersing
            ourselves in your vision, understanding your goals, audience, and
            brand identity.
          </p>
          <p>
            This deep collaboration ensures that every design decision we make
            aligns perfectly with your objectives, creating a seamless synergy
            between form and function. Whether it's a sleek, minimalist mobile
            app or a feature–rich website, our designs are tailored to captivate
            your target audience while delivering a seamless user experience.
          </p>
          <p>
            Our expertise is amplified by the use of cutting-edge tools like
            Figma, which allows us…………..
          </p>

          <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700">
            Learn More
          </button>
        </div>

        {/* Image */}
        <div className="flex-shrink-0">
          <img
            src={editImg}
            alt="Profile"
            className="rounded w-64 h-auto object-cover shadow-md"
          />
        </div>
      </div>

      {/* Back Button */}
      <div className="mt-6 text-center">
        <button className="px-6 py-2 border border-gray-400 text-gray-700 rounded hover:bg-gray-200">
          Back
        </button>
      </div>
    </div>
  );
};

export default AboutUsView;
