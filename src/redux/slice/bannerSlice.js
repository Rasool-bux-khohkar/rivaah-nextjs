import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getBanners } from '@/app/api/getBanners';

export const fetchBanners = createAsyncThunk(
    'banners/fetchBanners',
    async (_, { rejectWithValue }) => {
        try {
            const response = await getBanners();
            if (response && Array.isArray(response.data)) {
                return response.data;
            } else {
                throw new Error('Invalid response format');
            }
        } catch (error) {
            return rejectWithValue(error.message || 'Failed to fetch banners');
        }
    }
);

const bannersSlice = createSlice({
    name: 'banners',
    initialState: {
        banners: [],
        status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchBanners.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchBanners.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.banners = action.payload;
            })
            .addCase(fetchBanners.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export default bannersSlice.reducer;
