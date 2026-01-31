import axios from "../../../lib/axios";

export async function getBanners(params) {
  try {
    const response = await axios.get('api/get-banners', params);
    return response.data;
  } catch (error) {
    return res.status(error.response?.status || 500).json({ error: error.response?.data || 'get banners failed' });
  }
}
