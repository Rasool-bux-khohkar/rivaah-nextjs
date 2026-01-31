import { toast } from "react-toastify";

export const FormIkErrorHandler = (errors, setFieldError) => {
    if (errors) {
        Object.keys(errors).forEach((field) => {
            setFieldError(field, errors[field][0]);
        });
    } else {
        console.error(error);
    }
}
export const getFromLocalStorage = (key) => {
    if (!key || typeof window === 'undefined') {
        return ""
    }
    return localStorage.getItem(key)
}

export const toastSuccess = (message ="Success!") =>{
    toast(message, { hideProgressBar: false, autoClose: 2000, type: 'success' })
}


export const toastError = (message ="Error!") =>{
    toast(message, { hideProgressBar: false, autoClose: 2000, type: 'error' })
}