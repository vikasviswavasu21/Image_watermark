import app from '../server';

// Vercel serverless config:
// bodyParser must be disabled so Express + multer can handle multipart/form-data themselves.
// responseLimit raised to handle large image payloads (base64 encoded images).
export const config = {
  api: {
    bodyParser: false,
    responseLimit: '50mb',
    externalResolver: true,
  },
};

export default app;
