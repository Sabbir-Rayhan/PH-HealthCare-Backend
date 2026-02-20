import express, { Application, Request, Response } from "express";
import app from "./app";
import { envVars } from "./app/config/env";

const port = envVars.PORT // The port your express server will be running on.

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

// Basic route
app.get("/", (req: Request, res: Response) => {
  res.send("Hello, TypeScript + Express!");
});

const bootstrap = () => {
  try {
    // Start the server
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (err) {
    console.log("Failed to load Server :", err);
  }
};


bootstrap();