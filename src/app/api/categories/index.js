// import axiosInstance from '../../../utils/axiosInstance';
import axios from "../../../lib/axios";

export async function menuCategories() {
  try {
    const response = await axios.get('api/categories', );
    return response.data;
  } catch (error) {
    return res.status(error.response?.status || 500).json({ error: error.response?.data || 'categeries Fetch failed' });
  }
}

export async function getCategoriesWithSubCategories() {
  try {
    const response = await axios.get('api/getCategoriesWithSubCategories', );
    return response.data;
  } catch (error) {
    return res.status(error.response?.status || 500).json({ error: error.response?.data || 'categeries Fetch failed' });
  }
}
