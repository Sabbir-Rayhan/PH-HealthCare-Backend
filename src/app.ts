import express, { Application, Request, Response } from "express";
import { IndexRoutes } from "./Routes";
import { toNodeHandler } from "better-auth/node";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";
import notFound from "./app/middleware/notFound";
import cookieParser from "cookie-parser";
//import { auth } from "./app/lib/auth";

const app: Application = express();


//app.all("/api/auth/*splat", toNodeHandler(auth));


// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));


// Middleware to parse JSON bodies
app.use(express.json());

app.use(cookieParser())

app.use('/api/v1',IndexRoutes)

// Basic route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, TypeScript + Express!');
});


// Global Error Handler
app.use(globalErrorHandler);

//Not Found Route
app.use(notFound);

export default app;