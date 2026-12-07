const config = {
  async redirects() {
    return ["skyops", "atlas"].map((slug) => ({
      source: `/projects/${slug}`,
      destination: "/projects",
      permanent: true,
    }));
  },
};

export default config;
