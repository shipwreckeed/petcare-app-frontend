/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cuando conectes el API Gateway, puedes usarlo como proxy:
  // async rewrites() {
  //   return [{ source: "/api/:path*", destination: `${process.env.API_GATEWAY_URL}/:path*` }];
  // },
};
export default nextConfig;
