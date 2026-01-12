import { Field, ErrorMessage } from "formik";

const FirstForm = ({ nextStep, closeForm }) => {
  return (
    <div className="relative min-h-screen bg-gray-500 text-white p-4 sm:p-6 md:p-8 rounded-lg shadow-lg">
      {/* Close Button */}
      <button
        className="absolute top-4 right-4 text-white text-2xl font-bold hover:text-red-500 transition-all"
        onClick={closeForm}
      >
        ❌
      </button>

      <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
        Client Information
      </h1>

      {/* Personal Information */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h2 className="text-lg sm:text-xl font-semibold">
          Personal Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Client Name */}
          <Field
            name="clientName"
            placeholder="Client Name *"
            className="p-2 bg-gray-700 rounded w-full"
          />

          {/* Client ID */}
          <Field
            name="clientId"
            placeholder="Client ID (Auto Generated) *"
            className="p-2 bg-gray-700 rounded w-full"
            disabled
          />

          {/* Country Code & Phone */}
          <div className="flex gap-2 w-full">
            <Field
              as="select"
              name="countryCode"
              className="p-2 bg-gray-700 rounded w-1/6 text-white"
            >
              {[
                "+1 (USA)",
                "+44 (UK)",
                "+91 (India)",
                "+61 (Australia)",
                "+81 (Japan)",
                "+49 (Germany)",
                "+33 (France)",
                "+86 (China)",
                "+971 (UAE)",
                "+92 (Pakistan)",
              ].map((code, index) => (
                <option key={index} value={code.split(" ")[0]}>
                  {code}
                </option>
              ))}
            </Field>
            <Field
              name="phone"
              placeholder="Phone *"
              className="p-2 bg-gray-700 rounded w-5/6 text-white"
            />
          </div>

          {/* Email */}
          <Field
            name="email"
            type="email"
            placeholder="Email *"
            className="p-2 bg-gray-700 rounded w-full"
          />

          {/* Date of Birth */}
          <Field
            name="dob"
            type="date"
            placeholder="Date of Birth *"
            className="p-2 bg-gray-700 rounded w-full"
          />

          {/* Gender */}
          <Field
            name="gender"
            as="select"
            className="p-2 bg-gray-700 rounded w-full"
          >
            <option value="">Select Gender *</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </Field>

          {/* Marital Status */}
          <Field
            name="maritalStatus"
            as="select"
            className="p-2 bg-gray-700 rounded w-full"
          >
            <option value="">Marital Status *</option>
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
          </Field>

          {/* Nationality */}
          <Field
            name="nationality"
            placeholder="Nationality *"
            className="p-2 bg-gray-700 rounded w-full"
          />

          {/* National ID */}
          <Field
            name="nationalId"
            placeholder="National ID *"
            className="col-span-1 sm:col-span-2 p-2 bg-gray-700 rounded w-full"
          />
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h2 className="text-lg sm:text-xl font-semibold mt-6 mb-2">
          Emergency Contact
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            name="emergencyContact"
            placeholder="Emergency Contact Person"
            className="p-2 bg-gray-700 rounded w-full"
          />
          <Field
            name="emergencyRelation"
            placeholder="Relation"
            className="p-2 bg-gray-700 rounded w-full"
          />
          <Field
            name="emergencyPhone"
            placeholder="Emergency Contact Phone"
            className="p-2 bg-gray-700 rounded w-full"
          />
        </div>
      </div>

      {/* Identity Proofs Upload */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h2 className="text-lg sm:text-xl font-semibold mt-6 mb-2">
          Identity Proofs Upload
        </h2>

        {["Aadhar Card", "PAN Card", "", ""].map((doc, index) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-4"
          >
            {/* Identity Name Field */}
            {index < 2 ? (
              <Field
                name={`identityName${index}`}
                value={doc}
                className="p-2 bg-gray-700 rounded w-full"
                disabled
              />
            ) : (
              <Field
                name={`identityName${index}`}
                placeholder="Enter Other Document Name"
                className="p-2 bg-gray-700 rounded w-full text-white"
              />
            )}

            {/* Identity Number Field */}
            <Field
              name={`identityNumber${index}`}
              placeholder="Enter Document Number"
              className="p-2 bg-gray-700 rounded w-full text-white"
            />

            {/* File Upload Field */}
            <Field
              name={`identityProofs${index}`}
              type="file"
              className="p-2 bg-gray-700 rounded w-full text-white"
            />

            {/* Verification Status Dropdown */}
            <Field
              name={`verificationStatus${index}`}
              as="select"
              className="p-2 bg-gray-700 rounded w-full text-white"
            >
              <option value="">Verification Status</option>
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
              <option value="Rejected">Rejected</option>
            </Field>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-6">
        <button
          type="button"
          onClick={nextStep}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md transition-all duration-200"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default FirstForm;
