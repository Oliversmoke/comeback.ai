import { app } from '../src/server.js';
import connectDB from '../src/config/database.js';
import { initializeAI } from '../src/services/ai/providers.js';

let initialized = false;

const init = async () => {
  if (initialized) return;
  try { await connectDB(); } catch (e) { console.error('DB:', e.message); }
  try { await initializeAI(); } catch (e) { console.error('AI:', e.message); }
  initialized = true;
};

init();

export default app;
