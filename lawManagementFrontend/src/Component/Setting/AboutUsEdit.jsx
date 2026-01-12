import React, { useState } from "react";
import Wysiwyg from "react-simple-wysiwyg";
import editImg from "../../assets/images/component.png";

const initialAboutUs = `We are a team of creative visionaries and dedicated professionals, deeply committed to the art and science of designing extraordinary digital experiences. With a focus on mobile applications and website design, we specialize in turning complex ideas into elegant, functional, and visually stunning realities.

Our mission is to empower businesses and individuals by crafting designs that are not only aesthetically captivating but also intuitively user-friendly and purpose–driven.

At the heart of our process lies an unwavering commitment to excellence and innovation. We begin every project by immersing ourselves in your vision, understanding your goals, audience, and brand identity.

This deep collaboration ensures that every design decision we make aligns perfectly with your objectives, creating a seamless synergy between form and function. Whether it's a sleek, minimalist mobile app or a feature–rich website, our designs are tailored to captivate your target audience while delivering a seamless user experience.

Our expertise is amplified by the use of cutting-edge tools like Figma, which allows us…………..`;

const AboutUsEdit = ({ onPrevious }) => {
  const [content, setContent] = useState(initialAboutUs);
  const [imagePreview, setImagePreview] = useState(editImg);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    // Here you would save the content, e.g., via API
    alert("About Us content saved!");
    if (onPrevious) onPrevious();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Breadcrumb */}
      <div className="mb-4 text-gray-600 text-sm">
        <span className="font-semibold">About Us</span> &gt;{" "}
        <span className="font-semibold">Edit</span>
      </div>

      {/* Editor Box */}
      <div className="bg-white border border-green-400 p-6 rounded shadow-md">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Editor Section */}
          <div className="flex-1">
            <h2 className="text-lg font-semibold mb-4">Content</h2>
            <Wysiwyg
              value={content}
              onChange={(e) => setContent(e.target.value)}
              containerProps={{
                style: {
                  minHeight: "400px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  padding: "10px",
                },
              }}
            />
          </div>

          {/* Image Upload Section */}
          <div className="w-full md:w-80">
            <h2 className="text-lg font-semibold mb-4">Featured Image</h2>
            <div className="relative w-full h-80 border rounded overflow-hidden bg-gray-50">
              <img
                src={imagePreview}
                alt="Upload"
                className="object-cover w-full h-full"
                onError={(e) => {
                  e.target.src = editImg;
                }}
              />
              <label className="absolute bottom-0 w-full bg-black bg-opacity-50 text-white text-center py-2 cursor-pointer hover:bg-opacity-70 transition-all">
                Upload Image
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </label>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700"
          >
            Save
          </button>
          <button
            onClick={onPrevious}
            className="bg-gray-300 text-gray-800 px-6 py-2 rounded shadow hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutUsEdit;
