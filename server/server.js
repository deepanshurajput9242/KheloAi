import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { clerkMiddleware, requireAuth } from "@clerk/express";
import aiRouter from './src/routes/ai.routes.js';
import connectCloudinary from './src/config/cloudinary.config.js';
import userRouter from './src/routes/user.routes.js';
import socialRouter from './src/routes/social.routes.js';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

const app = express()

await connectCloudinary()

app.use(cors({
    origin: '*',
    exposedHeaders: ['Content-Type', 'Cache-Control', 'Connection'],
}))
app.use(express.json())
app.use(morgan('dev'))

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,                  // limit each IP to 100 requests per window
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests, please try again later.' }
})
app.use(limiter)

app.use(clerkMiddleware())

app.get('/',(req,res) => res.send('Server is Live!'))


app.use(requireAuth())


app.use('/api/ai', aiRouter)
app.use('/api/user', userRouter)
app.use('/api/social', socialRouter)

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
      console.log('Server is running on port',PORT);
  });
}

export default app;