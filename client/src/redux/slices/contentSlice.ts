import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/axios";
import type { Content, PaginatedResponse } from "@/types";

interface ContentState {
  items: Content[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
}

const initialState: ContentState = {
  items: [],
  total: 0,
  page: 1,
  limit: 20,
  totalPages: 0,
  loading: false,
  error: null,
};

export const fetchContent = createAsyncThunk<PaginatedResponse<Content>, { page?: number; limit?: number; search?: string; status?: string; sort?: string }>(
  "content/fetchContent",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/content", { params });
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch content");
    }
  }
);

export const createContent = createAsyncThunk<Content, Partial<Content>>(
  "content/createContent",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/content", payload);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to create content");
    }
  }
);

export const updateContent = createAsyncThunk<Content, { id: string; body: Partial<Content> }>(
  "content/updateContent",
  async ({ id, body }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/content/${id}`, body);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to update content");
    }
  }
);

export const deleteContent = createAsyncThunk<string, string>(
  "content/deleteContent",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/content/${id}`);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to delete content");
    }
  }
);

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContent.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchContent.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchContent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createContent.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.total += 1;
      })
      .addCase(updateContent.fulfilled, (state, action) => {
        const idx = state.items.findIndex((c) => c._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteContent.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c._id !== action.payload);
        state.total -= 1;
      });
  },
});

export default contentSlice.reducer;
