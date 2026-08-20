const config = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  googleBooksUrl: process.env.GOOGLE_BOOKS_API || "https://www.googleapis.com",
  googleBooksApiKey: process.env.GOOGLE_BOOKS_API_KEY || ""
};

export default config;