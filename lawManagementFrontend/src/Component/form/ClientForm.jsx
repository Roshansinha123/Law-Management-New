import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FirstForm from "./FirstForm";
import SecondForm from "./SecondForm";
import ThirdForm from "./ThirdForm";
import { useNavigate } from "react-router-dom";
import { AiOutlineCheck, AiOutlineLoading3Quarters } from "react-icons/ai";

const ClientForm = ({ setSubmit }) => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const steps = ["Client Info", "Case Details", "Criminal Records"];

  const initialValues = {
    clientId: "",
    clientName: "",
    dob: "",
    gender: "",
    maritalStatus: "",
    phone: "",
    email: "",
    nationality: "",
    nationalId: "",
    emergencyContact: "",
    emergencyRelation: "",
    emergencyPhone: "",
    identityProofs: "",
    country: "",
    state: "",
    city: "",
    ward: "",
    location: "",
    postalAddress: "",
    postalCode: "",
    caseNumber: "",
    caseTitle: "",
    caseType: "",
    courtName: "",
    filingDate: "",
    opposingParty: "",
    lawyerName: "",
    legalDocuments: "",
    caseSummaries: "",
    caseStatus: "",
    finalJudgmentDate: "",
    remarks: "",
    criminalRecord: false,
    caseId: "",
    offense: "",
    arrestDate: "",
    court: "",
    currentStatus: "",
    opponentName: "",
    previousLawyers: "",
    caseSummariesCriminal: "",
    documentUpload: "",
  };

  const validationSchema = Yup.object({
    clientName: Yup.string().required("Client Name is required"),
    dob: Yup.date().required("Date of Birth is required"),
    phone: Yup.string().required("Phone Number is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    nationality: Yup.string().required("Nationality is required"),
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = (values) => {
    console.log("Form Submitted", values);
    setSubmit(values);
    navigate("/client-details");
  };

  return (
    <div className="min-h-screen bg-gray-800 text-white flex flex-col items-center p-2 sm:p-6 md:p-5 w-full">
      {/* Step Bar */}
      <div className="flex justify-between w-full max-w-md md:max-w-lg lg:max-w-xl mb-6">
        {steps.map((label, index) => (
          <div key={index} className="flex-1 text-center">
            <div
              className={`w-8 h-8 md:w-10 md:h-10 mx-auto flex items-center justify-center rounded-full text-xs md:text-sm font-semibold ${step === index + 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-600 text-gray-300"
                }`}
            >
              {index + 1}
            </div>
            <p
              className={`text-xs md:text-sm mt-2 ${step === index + 1 ? "text-blue-400" : "text-gray-400"
                }`}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {() => (
          <Form className="w-full max-w-md md:max-w-2xl lg:max-w-4xl">
            {step === 1 && <FirstForm nextStep={nextStep} />}
            {step === 2 && (
              <SecondForm nextStep={nextStep} prevStep={prevStep} />
            )}
            {step === 3 && <ThirdForm prevStep={prevStep} />}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ClientForm;
