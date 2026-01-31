import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getBlogs, getBlogBySlug } from '@/app/api/getBlogs';

export const fetchBlogs = createAsyncThunk(
    'blogs/fetchBlogs',
    async (_, { rejectWithValue }) => {
        try {
            const response = await getBlogs();
            // response.data is expected to be the array of blogs
            if (response && (Array.isArray(response.data) || Array.isArray(response))) {
                return Array.isArray(response.data) ? response.data : response;
            } else {
                // If data is wrapped in 'data' key again or structure is different
                return [];
            }
        } catch (error) {
            return rejectWithValue(error.message || 'Failed to fetch blogs');
        }
    }
);

export const fetchBlogBySlug = createAsyncThunk(
    'blogs/fetchBlogBySlug',
    async (slug, { rejectWithValue }) => {
        try {
            const response = await getBlogBySlug(slug);
            if (response && response.data) {
                return response.data;
            } else {
                throw new Error('Blog not found');
            }
        } catch (error) {
            return rejectWithValue(error.message || 'Failed to fetch blog');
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
