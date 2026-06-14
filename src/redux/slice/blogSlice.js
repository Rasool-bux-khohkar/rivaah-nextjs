import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../lib/axios';

export const fetchBlogs = createAsyncThunk(
    'blogs/fetchBlogs',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get('/api/blogs');
            // response.data is expected to be the array of blogs
            if (response.data && (Array.isArray(response.data.data) || Array.isArray(response.data))) {
                return Array.isArray(response.data.data) ? response.data.data : response.data;
            } else {
                return [];
            }
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch blogs');
        }
    }
);

export const fetchBlogBySlug = createAsyncThunk(
    'blogs/fetchBlogBySlug',
    async ({ slug, preview = false }, { rejectWithValue }) => {
        try {
            const response = await axios.get(`/api/blogs/slug/${slug}${preview ? '?preview=true' : ''}`);
            if (response.data && response.data.data) {
                return response.data.data;
            } else if (response.data) {
                return response.data;
            } else {
                throw new Error('Blog not found');
            }
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch blog');
        }
    }
);


const blogsSlice = createSlice({
    name: 'blogs',
    initialState: {
        blogs: [],
        currentBlog: null,
        status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
        error: null,
    },
    reducers: {
        clearCurrentBlog: (state) => {
            state.currentBlog = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch All Blogs
            .addCase(fetchBlogs.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchBlogs.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.blogs = action.payload;
            })
            .addCase(fetchBlogs.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            // Fetch Single Blog
            .addCase(fetchBlogBySlug.pending, (state) => {
                state.status = 'loading';
                state.currentBlog = null;
            })
            .addCase(fetchBlogBySlug.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.currentBlog = action.payload;
            })
            .addCase(fetchBlogBySlug.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export const { clearCurrentBlog } = blogsSlice.actions;
export default blogsSlice.reducer;
