import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join((process.cwd(), '.env')) });

export default {
  node_prosses: process.env.NODE_PROSSES,
  port: process.env.PORT,
  cors_url: process.env.CORS_URL,
  database_url: process.env.DATABASE_URL,
};
