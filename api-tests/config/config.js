import dotenv from 'dotenv';

if (!process.env.BASE_URL) {
  dotenv.config(); // load .env only if BASE_URL isn't already set
}

export const baseUrl = process.env.BASE_URL;
