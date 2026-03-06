import express, { Application, Request, Response } from "express";
import { IndexRoutes } from "./Routes";
import { toNodeHandler } from "better-auth/node";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";
import notFound from "./app/middleware/notFound";
import cookieParser from "cookie-parser";
import { auth } from "./app/lib/auth";
import cors from "cors";
import path from "path";
import { envVars } from "./app/config/env";
//import { auth } from "./app/lib/auth";
import qs from "qs";
import { PaymentController } from "./app/module/payment/payment.controller";
import cron from "node-cron";
import { AppointmentService } from "./app/module/appointment/appointment.service";

const app: Application = express();

app.set("query parser", (str : string)=> qs.parse(str)); 

app.use('/api/auth',toNodeHandler(auth));

//app.all("/api/auth/*splat", toNodeHandler(auth));

app.post('/webhook',express.raw({type: 'application/json'}),PaymentController.handleStripeWebhookEvent)


app.use(cors({
  origin : [envVars.FRONTEND_URL,envVars.BETTER_AUTH_URL],
  credentials : true,
  methods : ["GET","POST","PUT","DELETE","PATCH","OPTIONS"],
  allowedHeaders : ["Content-Type","Authorization"],
}))

app.set('view engine', 'ejs');
app.set('views', path.resolve(
      process.cwd(),
      `src/app/template`,
    ));

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));


// Middleware to parse JSON bodies
app.use(express.json());

app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));


cron.schedule('*/25 * * * *', async () => {
  try{
    console.log("Running cron job to cancel Unpaid Appointments")
    await AppointmentService.cancelUnpaidAppointments();
  }catch(err : any){
    console.log("Error occured while cancelling the appoinment : ",err.message)
  }
});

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