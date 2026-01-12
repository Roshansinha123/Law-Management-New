
import React, { useState } from "react";
import { ArrowLeft, Upload, CheckCircle, XCircle, Loader2 } from "lucide-react";

const BusinessForm = () => {
  const [enableGST, setEnableGST] = useState({
    taxation: false,
    einvoice: false,
    bank: false,
  });

  const [formData, setFormData] = useState({
    lawyerName: "",
    companyName: "",
    businessLogo: null,
    businessLogoName: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
    telephone: "",
    mobile: "",
    fax: "",
    email: "",
    website: "",
    baseCurrencySymbol: "₹",
    financialYear: "01/04/2025 - 31/03/2026",
    bookBeginningForm: "",

    // GST Registration Details
    gstState: "",
    registrationType: "",
    gstin: "",
    invoiceBillPlaceFrom: "",
    periodicityGSTR1: "",
    einvoiceDocument: null,
    einvoiceDocumentName: "",
    applicationForm: "",

    // Bank Details
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    upiId: "",
  });

  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const [isLoading, setIsLoading] = useState(false);

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 5000);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileUpload = (field, nameField) => (event) => {
    const file = event.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        [field]: file,
        [nameField]: file.name,
      }));
    }
  };

  const handleGSTToggle = (section, value) => {
    setEnableGST((prev) => ({
      ...prev,
      [section]: value,
    }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      // Create FormData for multipart/form-data
      const formDataToSend = new FormData();

      // Add all text fields
      formDataToSend.append("lawyer_name", formData.lawyerName);
      formDataToSend.append("company_firm_name", formData.companyName);
      formDataToSend.append("address_line1", formData.addressLine1);
      formDataToSend.append("address_line2", formData.addressLine2);
      formDataToSend.append("city", formData.city);
      formDataToSend.append("state", formData.state);
      formDataToSend.append("country", formData.country);
      formDataToSend.append("pincode", formData.pinCode);
      formDataToSend.append("telephone", formData.telephone);
      formDataToSend.append("mobile", formData.mobile);
      formDataToSend.append("fax", formData.fax);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("website", formData.website);
      formDataToSend.append("financial_year", formData.financialYear);
      formDataToSend.append("book_beginning_form", formData.bookBeginningForm);

      // Add GST fields if enabled
      if (enableGST.taxation) {
        formDataToSend.append("gst_state", formData.gstState);
        formDataToSend.append("registration_type", formData.registrationType);
        formDataToSend.append("gstin", formData.gstin);
        formDataToSend.append(
          "periodicity_of_gstr_1",
          formData.periodicityGSTR1
        );
        formDataToSend.append("application_form", formData.applicationForm);
        formDataToSend.append(
          "invoice_bill_place_form",
          formData.invoiceBillPlaceFrom
        );
      }

      // Add bank details
      formDataToSend.append("bank_name", formData.bankName);
      formDataToSend.append("account_number", formData.accountNumber);
      formDataToSend.append("ifsc_code", formData.ifscCode);
      formDataToSend.append("upi_id", formData.upiId);

      // Add files if they exist
      if (formData.businessLogo) {
        formDataToSend.append("business_logo", formData.businessLogo);
      }

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/create-lawyer-business-form/`,
        {
          method: "POST",
          body: formDataToSend,
        }
      );

      const result = await response.json();

      if (response.ok) {
        showToast("Business form created successfully!", "success");
        console.log("Success:", result);
        // Optionally reset form or redirect
      } else {
        showToast(result.message || "Failed to create business form", "error");
      }
    } catch (error) {
      console.error("Error:", error);
      showToast("Network error. Please try again.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
  ];

  return (
    <div className="bg-gray-100 relative">
      {/* Toast Notification */}
      {toast.show && (
        <div
          className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg transition-all duration-300 ${
            toast.type === "success"
              ? "bg-green-500 text-white"
              : "bg-red-500 text-white"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <XCircle className="w-5 h-5" />
          )}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      <div className="w-full mx-auto rounded-lg shadow-sm">
        {/* Header */}
        <div className="flex items-center gap-2 p-4">
          <ArrowLeft className="w-5 h-5  text-gray-600" />
          <span className="text-gray-800 font-medium text-xl">Settings</span>
          <span className="text-gray-800">&nbsp;❯&nbsp;</span>
          <span className="text-gray-800 font-medium text-xl">
            Business Form
          </span>
        </div>

        <div className="p-6">
          {/* Business Details Section */}
          <div className="mb-8">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-800 bg-gray-200 py-2 px-4 rounded">
                Business Details
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {/* Left Column */}
              <div className="space-y-4">
                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Lawyer Name
                  </label>
                  <input
                    type="text"
                    value={formData.lawyerName}
                    onChange={(e) =>
                      handleInputChange("lawyerName", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter lawyer name"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Company/Firm Name
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) =>
                      handleInputChange("companyName", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter company name"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Address Line 2
                  </label>
                  <input
                    type="text"
                    value={formData.addressLine2}
                    onChange={(e) =>
                      handleInputChange("addressLine2", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter address line 2"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    State
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                  >
                    <option value="">Select state</option>
                    {states.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Pin Code
                  </label>
                  <input
                    type="text"
                    value={formData.pinCode}
                    onChange={(e) =>
                      handleInputChange("pinCode", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter pin code"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Telephone
                  </label>
                  <input
                    type="text"
                    value={formData.telephone}
                    onChange={(e) =>
                      handleInputChange("telephone", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter telephone"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Fax
                  </label>
                  <input
                    type="text"
                    value={formData.fax}
                    onChange={(e) => handleInputChange("fax", e.target.value)}
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter fax number"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Website
                  </label>
                  <input
                    type="text"
                    value={formData.website}
                    onChange={(e) =>
                      handleInputChange("website", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter website URL"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Financial Year
                  </label>
                  <input
                    type="text"
                    value={formData.financialYear}
                    onChange={(e) =>
                      handleInputChange("financialYear", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter financial year"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Business Logo
                  </label>
                  <div className="flex items-center gap-2 w-2/3">
                    <input
                      type="text"
                      placeholder={
                        formData.businessLogoName || "Choose file to upload"
                      }
                      className="flex-1 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                      readOnly
                      value={formData.businessLogoName}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload(
                        "businessLogo",
                        "businessLogoName"
                      )}
                      className="hidden"
                      id="businessLogo"
                    />
                    <label
                      htmlFor="businessLogo"
                      className="px-3 py-2 border bg-[#2B4B65] border-gray-200 rounded text-sm text-white hover:bg-[#2B4B99]cursor-pointer"
                    >
                      Browse
                    </label>
                  </div>
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Address Line 1
                  </label>
                  <input
                    type="text"
                    value={formData.addressLine1}
                    onChange={(e) =>
                      handleInputChange("addressLine1", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter address line 1"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter city"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Country
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) =>
                      handleInputChange("country", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter country"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Mobile
                  </label>
                  <input
                    type="text"
                    value={formData.mobile}
                    onChange={(e) =>
                      handleInputChange("mobile", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter mobile number"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    E-Mail
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter email address"
                  />
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Base Currency Symbol
                  </label>
                  <div className="flex items-center w-2/3">
                    <span className="px-3 py-2 bg-gray-100 border border-r-0 border-gray-300 rounded-l text-sm">
                      ₹
                    </span>
                    <input
                      type="text"
                      value={formData.baseCurrencySymbol}
                      onChange={(e) =>
                        handleInputChange("baseCurrencySymbol", e.target.value)
                      }
                      className="flex-1 px-3 py-2 border bg-white border-gray-300 rounded-r text-sm focus:outline-none focus:border-blue-500"
                      placeholder="Enter currency symbol"
                    />
                  </div>
                </div>

                <div className="flex items-center">
                  <label className="block w-1/3 text-sm font-bold text-gray-700">
                    Book Beginning Form
                  </label>
                  <input
                    type="text"
                    value={formData.bookBeginningForm}
                    onChange={(e) =>
                      handleInputChange("bookBeginningForm", e.target.value)
                    }
                    className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Enter book beginning form"
                  />
                </div>
              </div>
            </div>{" "}
          </div>

          {/* Taxation Details Section */}
          <div className="mb-8">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-800 bg-gray-200 py-2 px-4 rounded">
                Taxation Details
              </h2>
            </div>

            <div className="flex items-center justify-center gap-6 mb-6">
              <span className="text-md font-bold text-gray-700">
                Enable GST
              </span>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="enableGSTTaxation"
                    checked={enableGST.taxation === true}
                    onChange={() => handleGSTToggle("taxation", true)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">Yes</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="enableGSTTaxation"
                    checked={enableGST.taxation === false}
                    onChange={() => handleGSTToggle("taxation", false)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">No</span>
                </label>
              </div>
            </div>

            {enableGST.taxation && (
              <div className="border border-gray-200 rounded p-4 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {/* GST Registration Details */}
                  <div className="space-y-4">
                    <div className="text-center">
                      <h3 className="text-sm font-bold text-gray-700 bg-gray-200 py-2 px-4 rounded">
                        GST Registration Details
                      </h3>
                    </div>

                    <div className="flex items-center">
                      <label className="block w-1/3 text-sm font-bold text-gray-700">
                        State
                      </label>
                      <select
                        value={formData.gstState}
                        onChange={(e) =>
                          handleInputChange("gstState", e.target.value)
                        }
                        className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                      >
                        <option value="">Select state</option>
                        {states.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center">
                      <label className="block w-1/3 text-sm font-bold text-gray-700">
                        Registration Type
                      </label>
                      <input
                        type="text"
                        value={formData.registrationType}
                        onChange={(e) =>
                          handleInputChange("registrationType", e.target.value)
                        }
                        className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                        placeholder="Enter registration type"
                      />
                    </div>

                    <div className="flex items-center">
                      <label className="block w-1/3 text-sm font-bold text-gray-700">
                        GSTIN
                      </label>
                      <input
                        type="text"
                        value={formData.gstin}
                        onChange={(e) =>
                          handleInputChange("gstin", e.target.value)
                        }
                        className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                        placeholder="Enter GSTIN"
                      />
                    </div>

                    <div className="flex items-center">
                      <label className="block w-1/3 text-sm font-bold text-gray-700">
                        Periodicity of GSTR-1
                      </label>
                      <select
                        value={formData.periodicityGSTR1}
                        onChange={(e) =>
                          handleInputChange("periodicityGSTR1", e.target.value)
                        }
                        className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                      >
                        <option value="">Select periodicity</option>
                        <option value="Monthly">Monthly</option>
                        <option value="Quarterly">Quarterly</option>
                      </select>
                    </div>

                    <div className="flex items-center">
                      <label className="block w-1/3 text-sm font-bold text-gray-700">
                        Application Form
                      </label>
                      <input
                        type="text"
                        value={formData.applicationForm}
                        onChange={(e) =>
                          handleInputChange("applicationForm", e.target.value)
                        }
                        className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                        placeholder="Enter application form"
                      />
                    </div>
                  </div>

                  {/* E-Invoice Details */}
                  <div className="space-y-4">
                    <div className="text-center">
                      <h3 className="text-sm font-bold text-gray-700 bg-gray-200 py-2 px-4 rounded">
                        E-Invoice Details
                      </h3>
                    </div>

                    <div className="flex items-center">
                      <label className="block w-1/3 text-sm font-bold text-gray-700">
                        Enable GST
                      </label>
                      <div className="flex items-center gap-4 w-2/3">
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="enableGSTEinvoice"
                            checked={enableGST.einvoice === true}
                            onChange={() => handleGSTToggle("einvoice", true)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">Yes</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="enableGSTEinvoice"
                            checked={enableGST.einvoice === false}
                            onChange={() => handleGSTToggle("einvoice", false)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">No</span>
                        </label>
                      </div>
                    </div>

                    {enableGST.einvoice && (
                      <>
                        <div className="flex items-center">
                          <label className="block w-1/3 text-sm font-bold text-gray-700">
                            Applicable form
                          </label>
                          <div className="flex items-center gap-2 w-2/3">
                            <input
                              type="text"
                              placeholder={
                                formData.einvoiceDocumentName ||
                                "Choose file to upload"
                              }
                              className="flex-1 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                              readOnly
                              value={formData.einvoiceDocumentName}
                            />
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                              onChange={handleFileUpload(
                                "einvoiceDocument",
                                "einvoiceDocumentName"
                              )}
                              className="hidden"
                              id="einvoiceDocument"
                            />
                            <label
                              htmlFor="einvoiceDocument"
                              className="px-3 py-2 border bg-[#2B4B65] border-gray-300 text-white rounded text-sm hover:bg-[#2a3f50] cursor-pointer"
                            >
                              Browse
                            </label>
                          </div>
                        </div>

                        <div className="flex items-center">
                          <label className="block w-1/3 text-sm font-bold text-gray-700">
                            Invoice Bill Place From
                          </label>
                          <input
                            type="text"
                            value={formData.invoiceBillPlaceFrom}
                            onChange={(e) =>
                              handleInputChange(
                                "invoiceBillPlaceFrom",
                                e.target.value
                              )
                            }
                            className="w-2/3 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                            placeholder="Enter invoice bill place"
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bank Details Section */}
          <div className="mb-8">
            <div className="text-center mb-6">
              <h2 className="text-lg font-medium text-gray-800 bg-gray-200 py-2 px-4 rounded">
                Bank Details
              </h2>
            </div>
            <div className="border border-gray-200 rounded p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {/* Bank Account Details */}
                <div className="space-y-4">
                  <div className="text-center">
                    <h3 className="text-sm font-medium text-gray-700 py-2 px-4 rounded">
                      Bank Account Details
                    </h3>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <label className="w-full sm:w-40 text-sm font-bold text-gray-700">
                      Bank Name
                    </label>
                    <input
                      type="text"
                      value={formData.bankName}
                      onChange={(e) =>
                        handleInputChange("bankName", e.target.value)
                      }
                      className="flex-1 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <label className="w-full sm:w-40 text-sm font-bold text-gray-700">
                      Account Number
                    </label>
                    <input
                      type="text"
                      value={formData.accountNumber}
                      onChange={(e) =>
                        handleInputChange("accountNumber", e.target.value)
                      }
                      className="flex-1 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <label className="w-full sm:w-40 text-sm font-bold text-gray-700">
                      IFSC Code
                    </label>
                    <input
                      type="text"
                      value={formData.ifscCode}
                      onChange={(e) =>
                        handleInputChange("ifscCode", e.target.value)
                      }
                      className="flex-1 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* UPI ID Details */}
                <div className="space-y-4">
                  <div className="text-center">
                    <h3 className="text-sm font-medium text-gray-700 py-2 px-4 rounded">
                      UPI ID Details
                    </h3>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <label className="w-full sm:w-40 text-sm font-bold text-gray-700">
                      UPI ID
                    </label>
                    <input
                      type="text"
                      value={formData.upiId}
                      onChange={(e) =>
                        handleInputChange("upiId", e.target.value)
                      }
                      className="flex-1 px-3 py-2 border bg-white border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 mt-20">
            <button
              className="px-6 py-2 bg-[#2B4B65] text-white rounded text-sm hover:bg-[#32495c] transition-colors"
              onClick={handleSubmit}
            >
              Save
            </button>
            <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded text-sm hover:bg-gray-100  bg-white transition-colors">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessForm;
