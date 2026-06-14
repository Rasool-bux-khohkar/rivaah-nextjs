/** @type {import('next').NextConfig} */
const nextConfig = {
    // images: {

    //     domains: ['via.placeholder.com'],
    // }
    images: {
        unoptimized: true,
        domains: [process.env.HOST_NAME || 'https://api.rivaah.com', 'via.placeholder.com'],
        remotePatterns: [
            {
                hostname: process.env.HOST_NAME || 'api.rivaah.com',
                port: process.env.PORT || '8000',
                pathname: process.env.SERVER_IMAGES_PATH || '/images/**',
            },
        ],
    },
};

export default nextConfig;
