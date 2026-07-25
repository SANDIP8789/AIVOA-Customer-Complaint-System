import { createSlice } from "@reduxjs/toolkit";

const complaintSlice = createSlice({
  name: "complaints",
  initialState: {
    complaints: [],
  },
  reducers: {
    setComplaints: (state, action) => {
      state.complaints = action.payload;
    },

    addComplaint: (state, action) => {
      state.complaints.push(action.payload);
    },

    updateComplaint: (state, action) => {
      const index = state.complaints.findIndex(
        (c) => c.id === action.payload.id
      );

      if (index !== -1) {
        state.complaints[index] = action.payload;
      }
    },

    deleteComplaint: (state, action) => {
      state.complaints = state.complaints.filter(
        (c) => c.id !== action.payload
      );
    },
  },
});

export const {
  setComplaints,
  addComplaint,
  updateComplaint,
  deleteComplaint,
} = complaintSlice.actions;

export default complaintSlice.reducer;