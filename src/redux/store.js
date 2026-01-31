import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authReducer from './slice/authSlice';
import productReducer from './slice/productSlice';
import cartReducer from './slice/cartSlice';
import categoriesReducer from './slice/categoriesSlice';
import bannersReducer from './slice/bannerSlice';
import blogReducer from './slice/blogSlice';

const persistConfig = {
  key: 'root',
  storage,
};

const persistedAuthReducer = persistReducer(persistConfig, authReducer);
// Uncomment and create a persisted reducer if you want to persist other slices
// const persistedCustomerReducer = persistReducer(persistConfig, customerReducer);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    products: productReducer,
    cart: cartReducer,
    categories: categoriesReducer,
    banners: bannersReducer,
    blogs: blogReducer,
    // customer: persistedCustomerReducer, // If you want to persist customer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // To handle non-serializable actions from redux-persist
    }),
});

export const persistor = persistStore(store);

export default store;
