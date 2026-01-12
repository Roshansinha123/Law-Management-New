import React from "react";

const TermsAndConditionsView = ({ onEdit }) => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Navigation Tabs */}

      {/* Content Box */}
      <div className="bg-white p-6 rounded-lg shadow-md relative">
        {/* Title with Edit Icon */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Terms & Condition</h2>
          <button
            onClick={onEdit}
            className="text-blue-600 hover:underline flex items-center gap-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5h6m2 0a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h2m0-2h4m-4 0a2 2 0 012 2v2a2 2 0 01-2 2h-4m0-4v4m0 0H7m0 0v4m0-4h10"
              />
            </svg>
            Edit
          </button>
        </div>

        {/* Content */}
        <div className="text-sm space-y-4">
          <div>
            <h3 className="font-semibold">Introduction</h3>
            <p>
              Welcome to our website. If you continue to browse and use this
              website, you are agreeing to comply with and be bound by the
              following terms and conditions of use, which together with our
              privacy policy govern our relationship with you in relation to
              this website.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Ownership</h3>
            <p>
              The term 'Law Firm' or 'us' or 'we' refers to the Law Firm CAR
              RENTALS PRIVATE LIMITED whose registered office is at [Address].
              The term 'you' refers to the user or viewer of our website.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Terms of Use:</h3>
            <ol className="list-decimal list-inside space-y-1">
              <li>
                The content of the pages of this website is for your general
                information and use only.
              </li>
              <li>
                This website uses cookies to monitor browsing preferences.
              </li>
              <li>
                Neither we nor any third parties provide any warranty or
                guarantee as to the accuracy, timeliness, performance,
                completeness or suitability of the information and materials
                found or offered on this website.
              </li>
              <li>
                Your use of any information or materials on this website is
                entirely at your own risk.
              </li>
              <li>
                This website contains material which is owned by or licensed to
                us.
              </li>
              <li>
                All trademarks reproduced in this website which are not the
                property of, or licensed to, the operator are acknowledged on
                the website.
              </li>
              <li>
                Unauthorized use of this website may give rise to a claim for
                damages and/or be a criminal offence.
              </li>
              <li>
                From time to time this website may also include links to other
                websites.
              </li>
              <li>
                Your use of this website and any dispute arising out of such use
                of the website is subject to the laws of India.
              </li>
              <li>
                Specific offers will have might have additional Terms &
                Conditions.
              </li>
            </ol>
          </div>

          <div>
            <h3 className="font-semibold">Cancellation and Returns</h3>
            <p>
              You may cancel the booking up to 1 hour before the journey without
              any cancellation charges. Cancellations made less than 1 hour
              before the journey will be subject to a cancellation fee.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Refunds</h3>
            <p>
              If you are eligible for refunds based on the "Cancellation and
              Returns" policy above, the refund will be processed within 7-10
              business days to your original payment method.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex justify-center gap-4">
          <button className="px-6 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600">
            Edit
          </button>
          <button className="px-6 py-2 bg-gray-300 text-gray-800 rounded shadow hover:bg-gray-400">
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditionsView;
