import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from '../../lib/axios'
import { getFromLocalStorage } from '../../utils/functions';
import Router from 'next/router';
import Cookies from 'js-cookie';

const getAccessToken = () => {
    return getFromLocalStorage('accessToken')
    ? getFromLocalStorage('accessToken')
    : null
}

const getStorageUser = () => {
    return getFromLocalStorage('user')
    ? getFromLocalStorage('user')
    : null
}
const initialState = {
    user: getStorageUser(),
    accessToken: getAccessToken(),
    loading: false,
    isLoggedIn: getAccessToken() ? true : false
}

export const login = createAsyncThunk('auth/login', async (credentials) => {
    try {
        const response = await axios.post('/api/auth/login', credentials)
        return response.data
    } catch (error) {
        throw error.response?.data?.message;
    }
})

export const logout = createAsyncThunk('auth/logout', async () => {
    
    try {
        const response = await axios.post('/api/auth/logout')
        return response.data
    } catch (error) {
        throw error.response?.data?.message;
    }

})

export const checkAuthStatus = createAsyncThunk('auth/user', async () => {
    const response = await axios.get('/api/user')
    return response.data
})

export const uploadUserImage =  createAsyncThunk('upload/user', async (data) => {
    try {
        const response = await axios.post('/api/user/change-profile-image',data,{
            headers: {
           'Content-Type': 'multipart/form-data'
         }
        });
        return response.data;
    } catch (error) {
        throw error;
    }
})

export const signup = createAsyncThunk('auth/signup', async (credentials) => {
    try {
        const response = await axios.post('/api/auth/signup', credentials)
        return response.data
        
    } catch (error){
        throw error.response.data.message
    }
})

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAccessToken: (state, payload) => {
            localStorage.setItem('accessToken', payload.payload)
            return {
                ...state,
                accessToken: payload,
            };
        },
        setUser: (state, payload) => {
            localStorage.setItem("user",  JSON.stringify(payload.payload))
            return {
                ...state,
                user: payload,
            };
        },
        setLoading: (state, payload) => {

            return {
                ...state,
                loading: payload.payload,
            };
        },
        setIsLoggedIn: (state, payload) => {
            return {
                ...state,
                isLoggedIn: payload.payload,
            };
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true
            })
            .addCase(login.fulfilled, (state, { payload }) => {
                state.loading = false
                state.user = payload.user
                state.accessToken = payload.access_token
                state.isLoggedIn = true
                localStorage.setItem("accessToken", payload.access_token)
                localStorage.setItem("user",  JSON.stringify(payload.user))
                Cookies.set('accessToken', payload.access_token, { expires: 1 });
            })
            .addCase(logout.pending, (state) => {
                state.loading = true
            })
            .addCase(logout.fulfilled, (state) => {
                state.loading = false
                state.user = null
                state.isLoggedIn = false
                state.accessToken = false
                localStorage.removeItem('accessToken')
                localStorage.removeItem('user')
                Cookies.remove('accessToken')
            })
            .addCase(checkAuthStatus.pending, (state) => {
                state.loading = true
            })
            .addCase(checkAuthStatus.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload
                state.isLoggedIn = true
            })
            .addCase(uploadUserImage.pending, (state) => {
                state.loading = true
            })
            .addCase(uploadUserImage.fulfilled, (state, {payload}) => {
                state.loading = false
                state.user = payload;
                localStorage.setItem("user",  JSON.stringify(payload.data) )
            })
            .addCase(signup.pending, (state) => {
                state.loading = true
            })
            .addCase(signup.fulfilled, (state, { payload }) => {
                state.loading = false
                state.user = payload.user
                state.accessToken = payload.access_token
                state.isLoggedIn = true
                localStorage.setItem("accessToken", payload.access_token)
                localStorage.setItem("user",  JSON.stringify(payload.user))
                Cookies.set('accessToken', payload.access_token, { expires: 1 });
            })
    },
})

export const selectUser = (state) => state.auth.user
export const selectIsLoading = (state) => state.auth.loading

export const { setUser, setAccessToken, setIsLoggedIn, setLoading } = authSlice.actions;
export default authSlice.reducer
