import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Thunk action to fetch restaurants
export const fetchRestaurants = createAsyncThunk(
  "restaurants/fetchRestaurants",
  async (city, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://api.sampleapis.com/restaurants/restaurants"
      );
      const data = await response.json();

      // Filter by city if provided
      if (city) {
        return data.filter(
          (restaurant) =>
            restaurant.city &&
            restaurant.city.toLowerCase() === city.toLowerCase()
        );
      }
      return data;
    } catch (error) {
      return rejectWithValue("Failed to fetch restaurants");
    }
  }
);

const restaurantSlice = createSlice({
  name: "restaurants",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRestaurants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default restaurantSlice.reducer;
