'use client'
import Loader from '@/app/loading';
import { store, persistor } from './store';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';


export const StoreProvider = ({ children }) => {
    return (
        <Provider store={store}>
            <PersistGate loading={<Loader/>} persistor={persistor}>
                {children}
            </PersistGate>
        </Provider>
    )
}