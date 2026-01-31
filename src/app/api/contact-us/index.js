import axios from "../../../lib/axios";

export async function contactUsSubmission(params) {
  try {
    const response = await axios.post('api/contact-us/submission', params);
    return response.data;
  } catch (error) {
    return res.status(error.response?.status || 500).json({ error: error.response?.data || 'ContactUs Submission failed' });
  }
}
