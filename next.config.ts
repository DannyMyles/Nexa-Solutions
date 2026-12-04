import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old aliases kept so existing links and search results still land on the right page.
      { source: "/solutions/pos-point-of-sale-system", destination: "/solutions/pos-system", permanent: true },
      { source: "/solutions/school-college-and-university-management-software", destination: "/solutions/learning-management-system", permanent: true },
      { source: "/about", destination: "/company", permanent: true },
      { source: "/book-a-demo", destination: "/contact?intent=demo", permanent: false },
      // Pages folded into others.
      { source: "/process", destination: "/services#approach", permanent: true },
      { source: "/industries", destination: "/solutions", permanent: true },
      { source: "/work", destination: "/#work", permanent: true },
    ]
  },
}

export default nextConfig
