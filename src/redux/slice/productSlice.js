import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from '../../lib/axios'

// This api call for Home page product collections
export const fetchTopProducts = createAsyncThunk('topProducts', async (_, { rejectWithValue }) => {
    try {
        const res = await axios.get('/api/products/top/products');
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch products");
    }
});

export const fetchProducts = createAsyncThunk('products', async (params, { rejectWithValue }) => {
    try {
        const res = await axios.get('/api/products', {
            params: {
                paginate: true,
                ...params,
            },
        });
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch products");
    }
});

export const fetchProductsByCategory = createAsyncThunk('productsByCategory', async (params, { rejectWithValue }) => {
    try {
        const res = await axios.get('/api/products/by-category', {
            params: {
                paginate: true,
                ...params,
            },
        });
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch products");
    }
});

export const fetchProductDetail = createAsyncThunk('productDetail', async (slug, { rejectWithValue }) => {
    try {
        const res = await axios.get(`/api/products/${slug}`);
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch product");
    }
});

export const searchProducts = createAsyncThunk('searchProducts', async (params, { rejectWithValue }) => {
    try {
        const res = await axios.get(`/api/products/search?query=${params}`);
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch products");
    }
});

export const subCategoryProducts = createAsyncThunk('subCategoryProducts', async ({ slug, params }, { rejectWithValue }) => {
    try {
        const res = await axios.get(`/api/products/sub-category/products/${slug}`, {
            params: {
                paginate: true,
                ...params,
            },
        });
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch products");
    }
});

const ProductSlice = createSlice({
    name: 'product',
    initialState: {
        products: [],
        productsByCategory: [],
        productDetail: null,
        relativeProducts: [],
        topProducts: [],
        total: 0,
        per_page: 10,
        current_page: 1,
        last_page: 1,
        sortBy: 'newly',
        loading: false,
        postLoading: false,
        error: null,
    },
    reducers: {
        setProductsByCategory: (state, { payload }) => {
            state.productsByCategory = payload;
        },
        setProducts: (state, { payload }) => {
            state.products = payload;
        },
        setPerPage: (state, { payload }) => {
            state.per_page = payload;
        },
        setCurrentPage: (state, { payload }) => {
            state.current_page = payload;
        },
        setSortBy: (state, { payload }) => {
            state.sortBy = payload;
        },
        clearProductDetail(state) {
            state.productDetail = null;
            state.relativeProducts = [];
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, { payload }) => {
                if (payload?.data?.data) {
                    // Merge new products with the existing ones
                    state.products = [...state.products, ...payload.data.data];

                    // Update pagination data
                    state.per_page = payload.per_page;
                    state.total = payload.total;
                    state.current_page = payload.current_page;
                    state.last_page = payload.last_page;
                }
                state.loading = false;
            })
            .addCase(fetchProducts.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(fetchProductsByCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductsByCategory.fulfilled, (state, { payload }) => {
                state.productsByCategory = payload.data.data;
                state.total = payload.total;
                state.per_page = payload.per_page;
                state.current_page = payload.current_page;
                state.last_page = payload.last_page;
                state.loading = false;
            })
            .addCase(fetchProductsByCategory.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(fetchProductDetail.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductDetail.fulfilled, (state, { payload }) => {
                state.productDetail = payload.data;
                state.relativeProducts = payload.relativeProducts || [];
                state.loading = false;
            })
            .addCase(fetchProductDetail.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(subCategoryProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(subCategoryProducts.fulfilled, (state, { payload }) => {
                // state.productDetail = payload; // This seemed wrong in original code if payload is list of products. 
                // However, preserving behavior but just fixing error handling
                // The component seems to use the returned promise result to set local state, 
                // but we should probably store it here too? 
                // Based on variable name 'subCategoryProducts', it returns a list.
                // Original code assigned to productDetail, which might be a bug or reuse of state variable.
                // I will keep it as is to avoid breaking something I don't fully see, but error handling is key.
                state.productDetail = payload;
                state.loading = false;
                state.total = payload.total;
                state.per_page = payload.per_page;
                state.current_page = payload.current_page;
                state.last_page = payload.last_page;
            })
            .addCase(subCategoryProducts.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(fetchTopProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchTopProducts.fulfilled, (state, { payload }) => {
                state.topProducts = payload;
                state.loading = false;
            })
            .addCase(fetchTopProducts.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            });
    },
});

export const { setProducts, setProductsByCategory, setPerPage, setCurrentPage, setSortBy, clearProductDetail } = ProductSlice.actions;
export default ProductSlice.reducer;
