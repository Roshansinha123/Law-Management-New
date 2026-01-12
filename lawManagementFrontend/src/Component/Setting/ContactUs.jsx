import React from "react";

const ContactUs = () => {
  return (
    <div className="p-6  min-h-screen">
      {/* Main Content */}
      <div className="bg-white p-6 rounded-lg flex flex-col md:flex-row gap-6">
        {/* Left Panel - Contact Info */}
        <div className="flex-1 space-y-4">
          <div className="border rounded shadow p-4 bg-gray-100">
            <h3 className="font-semibold mb-2">1. Send us an email:</h3>
            <p>If you are facing any issue or/ for feedback, write to us at</p>
            <p className="text-blue-600">info@optacab.com</p>
          </div>

          <div className="border rounded shadow p-4 bg-gray-100">
            <h3 className="font-semibold mb-2">
              2. Pick up the phone and call us 24x7:
            </h3>
            <p>9988885555</p>
            <p className="text-sm text-gray-600">
              (standard STD/local charges apply)
            </p>
          </div>

          <div className="border rounded shadow p-4 bg-gray-100">
            <h3 className="font-semibold mb-2">
              3. Send snail mail to this address
            </h3>
            <p>Law Firm Pvt. Ltd.</p>
            <p>3rd & 4th Floors, Merad, East</p>
            <p>Manishnagar, Mumbai - 879995</p>
          </div>

          <div className="border rounded shadow p-4 bg-gray-100">
            <h3 className="font-semibold mb-2">
              4. Grievance Redressal - Owner Address
            </h3>
            <p>Arpit Jain</p>
            <p className="text-blue-600">nodal.officer@optacab.com</p>
            <p>2nd, 3rd & 4th Floors, 1137, RG Towers</p>
            <p>100ft Road, Indiranagar, Bangalore - 560038</p>
          </div>
        </div>

        {/* Right Panel - Map */}
        <div className="w-full md:w-1/2">
          <iframe
            title="Google Map"
            className="w-full h-full min-h-[400px] border rounded shadow"
            src="https://maps.google.com/maps?q=Indiranagar%20Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
