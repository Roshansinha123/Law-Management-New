import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  step: 1,
  step1Data: {}, 
  documents: [], 
  caseProgress: {},
  legalComments: {}, 
  courtAppearance: [],
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    nextStep: (state) => {
      state.step += 1;
    },
    prevStep: (state) => {
      state.step -= 1;
    },
    updateFormData: (state, action) => {
      state.step1Data = { ...state.step1Data, ...action.payload };
    },
    updateDocuments: (state, action) => {
      state.documents = action.payload;
    },
    setStep1Data: (state, action) => {
      state.step1Data = action.payload;
    },

 
    setCaseProgressData: (state, action) => {
      state.caseProgress = { ...state.caseProgress, ...action.payload };
    },
    setCourtAppearanceData: (state, action) => {
      state.courtAppearance = action.payload;
    }
    
    // setCourtAppearanceData: (state, action) => {
    //   state.courtAppearance = action.payload;
    // },
  },
});

export const {
  nextStep,
  prevStep,
  updateFormData,
  updateDocuments,
  setStep1Data,
  setCaseProgressData,
  setLegalCommentsData,
  setCourtAppearanceData,
} = formSlice.actions;

export default formSlice.reducer;
