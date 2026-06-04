import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/axios";
import type { AnalyticsOverview } from "@/types";

interface AnalyticsState {
  overview: AnalyticsOverview | null;
  loading: boolean;
  error: string | null;
}

const initialState: AnalyticsState = {
  overview: null,
  loading: false,
  error: null,
};

export const fetchAnalyticsOverview = createAsyncThunk<AnalyticsOverview>(
  "analytics/fetchOverview",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/analytics/overview");
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch analytics");
    }
  }
);

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalyticsOverview.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAnalyticsOverview.fulfilled, (state, action) => {
        state.loading = false;
        state.overview = action.payload;
      })
      .addCase(fetchAnalyticsOverview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default analyticsSlice.reducer;
