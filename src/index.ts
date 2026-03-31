import express from 'express';
import { setupRoutes } from './server';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup can be done here

setupRoutes(app);

app.listen(PORT, () => {
	console.log(`Project Documentation Context with AI server is running on http://localhost:${PORT}`);
});