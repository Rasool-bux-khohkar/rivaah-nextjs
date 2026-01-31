import axios from "../../../lib/axios";

export async function checkoutSubmission(params) {
    try {
        const response = await axios.post('api/checkout', params);
        return response.data;
    } catch (error) {
        // if (error.response) {
        //     // The request was made and the server responded with a status code
        //     // that falls out of the range of 2xx
        //     console.error('API Error Response:', error.response.data);
        //     throw new Error(error.response.data || 'Something went wrong, please try again');
        // } else if (error.request) {
        //     // The request was made but no response was received
        //     console.error('No response received:', error.request);
        //     throw new Error('No response from server, please check your connection and try again');
        // } else {
        //     // Something happened in setting up the request that triggered an Error
        //     console.error('Error setting up the request:', error.message);
        //     throw new Error('Failed to submit data, please try again');
        // }

        console.error('API Error Response:', error.response);
        // throw new Error(error.response.data || 'Something went wrong, please try again');
        throw error.response;
    }
}
