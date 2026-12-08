import { defineConfig } from 'vite';

if (process.env.VERCEL && !process.env.VITE_API_ORIGIN?.trim()) {
  throw new Error(
    'VITE_API_ORIGIN must be set to the HTTPS origin of the DevUP backend on Vercel.',
  );
}

const composeOrigin = process.env.DEVUP_PROXY_ORIGIN ?? 'https://localhost';
const trustLocalCertificate = !process.env.DEVUP_PROXY_ORIGIN;

const proxy = {
  '^/api/(auth|workspaces|tasks|notifications|users|github|direct-conversations)(/|\\?|$)': {
    target: composeOrigin,
    secure: !trustLocalCertificate,
  },
  '/socket.io': { target: composeOrigin, secure: !trustLocalCertificate, ws: true },
};

export default defineConfig({ server: { proxy }, preview: { proxy } });
