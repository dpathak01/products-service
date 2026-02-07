import dotenv from 'dotenv';
dotenv.config();

export const env = {
  port: Number(process.env.PORT),
  mongoUri: process.env.MONGO_URI!,
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET!,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET!,
  jwtAccessExpires: process.env.JWT_ACCESS_EXPIRES!,
  jwtRefreshExpires: process.env.JWT_REFRESH_EXPIRES!
};
