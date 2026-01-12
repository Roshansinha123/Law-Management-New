import React, { useState } from "react";
import Wysiwyg from "react-simple-wysiwyg";
import editImg from "../../assets/images/component.png";

const TermsAndConditionsEdit = ({ onPrevious }) => {
  const [content, setContent] = useState(
    `<h2>Introduction</h2>
<p>Welcome to our website. If you continue to browse and use this website, you are agreeing to comply with and be bound by the following terms and conditions of use, which together with our privacy policy govern our relationship with you in relation to this website.</p>

<h2>Ownership</h2>
<p>The term 'Law Firm' or 'us' or 'we' refers to the Law Firm CAR RENTALS PRIVATE LIMITED whose registered office is at [Address]. The term 'you' refers to the user or viewer of our website.</p>

<h2>Terms of Use:</h2>
<ol>
  <li>The content of the pages of this website is for your general information and use only.</li>
  <li>This website uses cookies to monitor browsing preferences.</li>
  <li>Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials found or offered on this website.</li>
  <li>Your use of any information or materials on this website is entirely at your own risk.</li>
  <li>This website contains material which is owned by or licensed to us.</li>
  <li>All trademarks reproduced in this website which are not the property of, or licensed to, the operator are acknowledged on the website.</li>
  <li>Unauthorized use of this website may give rise to a claim for damages and/or be a criminal offence.</li>
  <li>From time to time this website may also include links to other websites.</li>
  <li>Your use of this website and any dispute arising out of such use of the website is subject to the laws of India.</li>
  <li>Specific offers will have might have additional Terms & Conditions.</li>
</ol>

<h2>Cancellation and Returns</h2>
<p>You may cancel the booking up to 1 hour before the journey without any cancellation charges. Cancellations made less than 1 hour before the journey will be subject to a cancellation fee.</p>

<h2>Refunds</h2>
<p>If you are eligible for refunds based on the "Cancellation and Returns" policy above, the refund will be processed within 7-10 business days to your original payment method.</p>`
  );
  const [imagePreview, setImagePreview] = useState(editImg);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    // Handle save logic here
    console.log("Saving content:", content);
    console.log("Saving image:", imagePreview);
  };

  return (
    <div className="bg-gray-100 p-6">
      {/* Breadcrumb */}
      <div className="flex items-center mb-4 text-sm text-gray-600">
        <span className="text-[#214162] cursor-pointer">Settings</span>
        <span className="mx-2">➔</span>
        <span className="text-[#214162] cursor-pointer">
          Terms and Conditions
        </span>
        <span className="mx-2">➔</span>
        <span>Edit</span>
      </div>

      {/* Editor Box */}
      <div className="bg-gray-100">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Editor Section */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-4">Content</h3>
            <div className="border rounded-lg overflow-hidden">
              <Wysiwyg
                value={content}
                onChange={(e) => setContent(e.target.value)}
                containerProps={{
                  style: {
                    minHeight: "600px",
                    padding: "1rem",
                  },
                }}
              />
            </div>
          </div>

          {/* Image Upload Section */}
          <div className="w-full md:w-1/3">
            <h3 className="text-lg font-semibold mb-4">Featured Image</h3>
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="aspect-w-16 aspect-h-9 mb-4 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = editImg;
                  }}
                />
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="block w-full text-center px-4 py-2 bg-[#214162] text-white rounded-md cursor-pointer hover:bg-[#1a3450] transition-colors"
              >
                Upload Image
              </label>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex justify-end gap-4">
          <button
            onClick={onPrevious}
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-[#214162] text-white rounded-md hover:bg-[#1a3450]"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditionsEdit;
