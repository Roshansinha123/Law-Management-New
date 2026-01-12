import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "../Component/Home";
import CheckAuth from "../Component/CheckAuth";
import Login from "../Component/login/Login";
import Register from "../Component/login/Register";
import Layout from "../Layout/Layout";
import Form from "../Component/form/Form";
import CaseProgress from "../Component/CaseManagement/CaseProgress";
import DocumentValidate from "../Component/DocumentValidate";
import AppointmentTable from "../Component/AppointmentTable";
import DashboardMain from "../Layout/DashboardMain";
import ClientMeeting from "../Component/ClientMeeting";
import BillingAndInvoice from "../Component/BillingAndInvoiveManage/BillingAndInvoice";

import CaseDeadline from "../Component/form/CaseDeadlineForm";
import FileStorageTable from "../Component/FileStorageTable";

import TaskForm from "../Component/TaskManagement";
import CaseLawSuggestions from "../Component/CaseLawSuggestions";
import WebScrapingJudgmentUI from "../Component/WebScrapingJudgmentUI";
import SearchCaseByKeyword from "../Component/SearchCaseByKeyword";
import SearchCases from "../Component/SearchCases";
import InvoiceDetails from "../Component/InvoiceDetails";
import CaseStepper from "../Component/CaseManagement/CaseStepper";
import UploadDocument from "../Component/CaseManagement/UploadDocument";

import CaseFormStandalone from "../Component/form/CaseFormStandalone";
import CaseAndClientMAnagement from "../Component/CaseManagement/CaseAndClientMAnagement";

import CaseManageReport from "../Component/CaseManagement/CaseManageReport";

import RoleBasedAccess from "../Component/Lawter&StaffManagement/RoleBasedAccess";
import TaskAssignmentTracking from "../Component/Lawter&StaffManagement/TaskAssignmentTracking";
import InternalMessagingSystem from "../Component/Lawter&StaffManagement/InternalMessagingSystem";

import AllCase from "../Component/CaseManagement/AllCase";
import LegalDocumentManagement from "../pages/LegalDocument";
import LoginCredentialsForm from "../Component/ClientSelfServicePortal/LoginCredentialsForm";
import ClientPersonalDetails from "../Component/ClientManagementAnother/ClientPersonalDetails";
import IdentityProofUpload from "../Component/ClientManagementAnother/IdentityProofUpload";
import ClientResidentialInformation from "../Component/ClientManagementAnother/ClientResidentalInformation";
import ClientLegalHistoryDetails from "../Component/ClientManagementAnother/ClientLegalHistoryDetails";
import ClientCriminalRecord from "../Component/ClientManagementAnother/ClientCriminalRecord";
import ClientTermsOfEngagement from "../Component/ClientManagementAnother/ClientTermsOfEngagement";
import ManageClient from "../Component/ClientManagementAnother/ManageClient";
import ViewClientDetails from "../Component/ClientManagementAnother/ViewClientDetails";
import OnlineCaseSubmission from "../Component/OnlineCaseSubmissionCourt/OnlineCaseSubmission";
import AutoFillingLegalForm from "../Component/OnlineCaseSubmissionCourt/AutoFillingLegalForm";
import CaseFillingStatusTracking from "../Component/OnlineCaseSubmissionCourt/CaseFillingStatusTracking";
import InterationWithGovernmentPortal from "../Component/OnlineCaseSubmissionCourt/InterationWithGovernmentPortal";

import LegalCaseSearch from "../Component/LegalSearchAndLawrefrence/LegalCaseSearch";
import CaseManagement from "../Component/form/CaseManagement";
import EditClientDetails from "../Component/ClientManagementAnother/EditClientDetails";
import CourtJurisdictionSelection from "../Component/MultiCourtJurisdictionSupport/CourtJurisdictionSelection";
import DigitalEvidenceStorage from "../Component/EvidenceWitnessManagement/DigitalEvidenceStorage";
import WitnessSchedulingForm from "../Component/EvidenceWitnessManagement/WitnessSchedulingForm";
import EvidenceChainOfCustodyForm from "../Component/EvidenceWitnessManagement/EvidenceChainOfCustodyForm";
import Setting from "../pages/Setting";
import LegalComments from "../Component/CaseManagement/LegalComments";
import ClientMeetingScheduler from "../Component/ApoitmentAndMeetingSceduling/ClientMeetingScheduler";
import TaskManagement from "../Component/ApoitmentAndMeetingSceduling/TaskManagement";
import CaseDeadlineAlert from "../Component/ApoitmentAndMeetingSceduling/CaseDeadlineAlerts";
import AutoFillLegalForm from "../Component/OnlineCaseSubmissionCourt/AutoFillingLegalForm";
import LawyerLicenseRenewalForm from "../Component/ComplinceAndRegulatory/LawyerLicenseRenewalForm";
import CourtFilingDeadlineTracker from "../Component/ComplinceAndRegulatory/CourtFilingDeadlineTracker";
import ManageAppointment from "../Component/ApoitmentAndMeetingSceduling/ManageAppointment";
import ManagePortal from "../Component/ClientSelfServicePortal/ManagePortal";
import LegalFormCreation from "../Component/ComplinceAndRegulatory/LegalFormCreation";
import GovernmentComplianceReportForm from "../Component/ComplinceAndRegulatory/GovernmentCompilanceForm";
import ManageLawyer from "../Component/Lawter&StaffManagement/ManageLawyer";
import BusinessForm from "../Component/NavbarSetting";
import ManageMultiCourt from "../Component/MultiCourtJurisdictionSupport/ManageMultiCourt";
import ManageLawyerLicense from "../Component/ComplinceAndRegulatory/ManageLawyerLicense";
import ManageCourtFilling from "../Component/ComplinceAndRegulatory/ManageCourtFilling";
import ManageLegalForm from "../Component/ComplinceAndRegulatory/ManageLegalForm";
import ManageGovernmentCompilance from "../Component/ComplinceAndRegulatory/ManageGovernmentCompilance";
import ManageClientMeetings from "../Component/ApoitmentAndMeetingSceduling/ManageClientMeeting";
import ManageCaseDeadline from "../Component/ApoitmentAndMeetingSceduling/ManageCaseDeadline";
import WebScrapingJudgments from "../Component/LegalSearchAndLawrefrence/WebScrapping";
import SearchByKeywords from "../Component/LegalSearchAndLawrefrence/SearchByKeywords";
import ManageTask from "../Component/ApoitmentAndMeetingSceduling/ManageTask";
import ManageLegalDocument from "../Component/LegalDocument/ManageLegalDocument";
import ManageEvidence from "../Component/EvidenceWitnessManagement/ManageEvidence";
import ManageSechduleWitness from "../Component/EvidenceWitnessManagement/ManageSechduleWitness";
import ManageEvidenceDigital from "../Component/EvidenceWitnessManagement/ManageEvidenceDigital";
import ManageOnlineCase from "../Component/OnlineCaseSubmissionCourt/ManageOnlineCase";
import ManageAutoFilling from "../Component/OnlineCaseSubmissionCourt/ManageAutoFilling";
import ManageCaseFilling from "../Component/OnlineCaseSubmissionCourt/ManageCaseFilling";
import ManageGovernmentPortal from "../Component/OnlineCaseSubmissionCourt/ManageGovernmentPortal";
import SecureMessageAndChat from "../Component/ClientCommunicationAndCrm/SecureMessageAndChat";
import ClientEnquiryTicketSystem from "../Component/ClientCommunicationAndCrm/ClientEnquiryTicketSystem";
import ClientFeedbackAndReviewSystem from "../Component/ClientCommunicationAndCrm/ClientFeedbackAndReviewSystem";
import ManageClientEnquiry from "../Component/ClientCommunicationAndCrm/ManageClientEnquiry";
import ManageClientFeedback from "../Component/ClientCommunicationAndCrm/ManageClientFeedback";
import ManageSecureMessage from "../Component/ClientCommunicationAndCrm/ManageSecureMessage";


const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <CheckAuth>
        <Layout />
      </CheckAuth>
    ),
    children: [
      {
        path: "/",
        element: <DashboardMain />,
      },
      {
        path: "/form",
        element: <Form />,
      },
      {
        path: "/case-progress",
        element: <CaseProgress />,
      },
      {
        path: "/document-validation",
        element: <DocumentValidate />,
      },
      // appointment schedule
      {
        path: "/appointment-schedule",
        element: <AppointmentTable />,
      },
      { 
        path: "/manage-client-meeting",
        element: <ManageClientMeetings />

      },
       { 
        path: "/manage-case-deadline",
        element: <ManageCaseDeadline />

      },
      {
        path: "/client-meeting-sceduler",
        element: <ClientMeetingScheduler />,
      },
      {
        path: "/task-management",
        element: <TaskManagement />,
      },
      {
        path: "/case-deadline-alert",
        element: <CaseDeadlineAlert />,
      },
      {
        path: "/manage-appointment",
        element: <ManageAppointment />,
      },
      {
        path: "/manage-task",
        element: <ManageTask />,
      },

      {
        path: "/legal-comments",
        element: <LegalComments />,
      },

      {
        path: "/client-meeting",
        element: <ClientMeeting />,
      },
      // {
      //   path: "/case-steaper",
      //   element: <CaseStepper />,
      // },
      {
        path: "/legal-stepper",
        element: <CaseStepper />,
      },
      {
        path: "/eidence-witness-management",
        element: <DigitalEvidenceStorage />,
      },

      {
        path: "/case-deadline",
        element: <CaseDeadline />,
      },
      {
        path: "/file-storage-table",
        element: <FileStorageTable />,
      },
      {
        path: "/upload-document",
        element: <UploadDocument />,
      },
      {
        path: "/legal-document",
        element: <LegalDocumentManagement />,
      },
      {
        path: "/all-cases",
        element: <CaseManageReport />,
      },

      {
        path: "/case-management",
        element: <AllCase />,
      },
      {
        path: "/billing-invoice-manage",
        element: <BillingAndInvoice />,
      },
      {
        path: "/client-self-service-portal",
        element: <LoginCredentialsForm />,
      },

      {
        path: "/web-scraping-page",
        element: <WebScrapingJudgmentUI />,
      },
      {
        path: "/search-case-by-keyword",
        element: <SearchCaseByKeyword />,
      },
      {
        path: "/task-form",
        element: <TaskForm />,
      },
      {
        path: "/case-law-suggestions",
        element: <CaseLawSuggestions />,
      },
      {
        path: "/search-cases",
        element: <SearchCases />,
      },
      {
        path: "/invoice",
        element: <InvoiceDetails />,
      },
      {
        path: "/witness-scheduling",
        element: <WitnessSchedulingForm />,
      },
      {
        path: "/evidence-chain-of-custody",
        element: <EvidenceChainOfCustodyForm />,
      },
      {
          path : "/manage-evidence",
          element: <ManageEvidence/>
      },
      {
          path : "/manage-sechdule-witness",
          element: <ManageSechduleWitness/>
      },
       {
          path : "/manage-evidence-digital",
          element: <ManageEvidenceDigital/>
      },

      {
        path: "/case-steaper/:clientId",
        element: <CaseStepper />,
      },
      // {
      //   path: "/case-steaper",
      //   element: <CaseStepper />,
      // },
      {
        path: "/case-client-manage",
        element: <CaseAndClientMAnagement />,
      },
      {
        path: "/edit-form",
        element: <CaseFormStandalone />,
      },
      {
        path: "/lawyer-staff-management",
        element: <RoleBasedAccess />,
      },
      {
        path: "/task-assignment-tracking",
        element: <TaskAssignmentTracking />,
      },
      {
        path: "/internal-messaging-system",
        element: <InternalMessagingSystem />,
      },
      // client manage another
      {
        path: "/client-personal-details",
        element: <ClientPersonalDetails />,
      },
      {
        path: "/identity-proof-upload",
        element: <IdentityProofUpload />,
      },
      {
        path: "/client-residential-information",
        element: <ClientResidentialInformation />,
      },
      {
        path: "/client-legal-history-details",
        element: <ClientLegalHistoryDetails />,
      },
      {
        path: "/client-criminal-record",
        element: <ClientCriminalRecord />,
      },
      {
        path: "/terms-of-engagement",
        element: <ClientTermsOfEngagement />,
      },
      {
        path: "/manage-client",
        element: <ManageClient />,
      },
      {
        path: "/view-client-details/:client_id",
        element: <ViewClientDetails />,
      },
      {
        path: "/edit-client-details/:client_id",
        element: <EditClientDetails />,
      },
      //case management
      {
        path: "/case-management",
        element: <CaseManagement />,
      },
      {
        path: "/manage-lawyer",
        element: <ManageLawyer />,
      },

      // Online case submission
      {
        path: "/online-case-submission",
        element: <OnlineCaseSubmission />,
      },
      {
        path: "/auto-filling-legal-form",
        element: <AutoFillLegalForm />,
      },
      {
        path: "/case-filing-status-tracking",
        element: <CaseFillingStatusTracking />,
      },
      {
        path: "/integration-with-government-portal",
        element: <InterationWithGovernmentPortal />,

      },
      {
        path : "/manage-online-case",
        element: <ManageOnlineCase/>
      },
      {
        path: "/manage-auto-filling",
        element: <ManageAutoFilling/>
      },
      {
        path : "/manage-case-filling",
        element: <ManageCaseFilling/>
      },
      {
        path: "/manage-government-portal",
        element: <ManageGovernmentPortal/>
      },


      //settings
      {
        path: "/setting",
        element: <Setting />,
      },
      {
        path: "/manage-portal",
        element: <ManagePortal />,
      },
      {
        path: "/manage-multi-court",
        element: <ManageMultiCourt />,
      },

      // legal case search
      {
        path: "/legal-case-search",
        element: <LegalCaseSearch />,
      },
      {
        path: "/web-scraping-judgments",
        element: <WebScrapingJudgments />,
      },
      {
        path: "/search-by-keywords",
        element: <SearchByKeywords />,
      },

      {
        path: "/multi-court-jurisdiction-support",
        element: <CourtJurisdictionSelection />,
      },

      // compliance and regulatory form
      {
        path: "/lawyer-license-renewal-form",
        element: <LawyerLicenseRenewalForm />,
      },
      {
        path: "/court-filling-deadline-tracker",
        element: <CourtFilingDeadlineTracker />,
      },
      {
        path: "/legal-form-auto-submission",
        element: <LegalFormCreation />,
      },
      {
        path: "/government-compilance-form",
        element: <GovernmentComplianceReportForm />,
      },
      {
        path: "/manage-lawyer-license",
        element: <ManageLawyerLicense />,
      },
      {
        path: "/manage-court-filling",
        element: <ManageCourtFilling />,
      },
      {
        path: "/manage-legal-form",
        element: <ManageLegalForm />,
      },
      {
        path: "/manage-gov-compilance",
        element: <ManageGovernmentCompilance />,
      },

      // setting navbar
      {
        path: "/navbar-setting",
        element: <BusinessForm />,
      },
      {
        path: "/manage-legal-documnet",
        element: <ManageLegalDocument/>,
      },
      // client communication and crm
      {
        path: "/secure-message-and-chat",
        element: <SecureMessageAndChat/>,
      },
      {
        path: "/client-enquiry-ticket-system",
        element: <ClientEnquiryTicketSystem/>,
      },
      {
        path: "/client-feedback-and-review-system",
        element: <ClientFeedbackAndReviewSystem/>,
      },
       {
        path: "/manage-client-enquiry",
        element: <ManageClientEnquiry/>,
      },
       {
        path: "manage-client-feedback/",
        element: <ManageClientFeedback/>,
      },
       {
        path: "/manage-secure-message",
        element: <ManageSecureMessage/>,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);

export default router;
