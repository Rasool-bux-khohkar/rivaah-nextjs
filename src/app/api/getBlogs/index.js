import axios from "../../../lib/axios";

export async function getBlogs(params) {
    try {
        const response = await axios.get('api/blogs', { params });
        return response.data;
    } catch (error) {
        console.error("Get blogs error:", error);
        // Return empty array or throw, depending on preference. 
        // Consistent with getBanners:
        return { data: [] };
    }
}

export async function getBlogBySlug(slug) {
    try {
        const response = await axios.get(`api/blogs/slug/${slug}`);
        return response.data;
    } catch (error) {
        console.error("Get blog by slug error:", error);
        return null;
    }
}
