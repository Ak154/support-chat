// import http from "http";
// import express from "express";
// import cors from "cors";
// import helmet from "helmet";
// import { rateLimit, ipKeyGenerator } from "express-rate-limit";
// import dotenv from "dotenv";
// dotenv.config();
// import dbconfig from "./Config/dbConfig.mjs";
// import { Server } from "socket.io";
// import authRoutes from "./routes/authRoutes.mjs";
// import chatRoutes from "./routes/chatRoutes.mjs";
// import { handleSocketConnections } from "./socket/socketHandler.mjs";

// const app = express();

// dbconfig()

// const server = http.createServer(app);
// const io = new Server(server, {
//   cors: {
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST"],
//   },
// });

// app.set("trust proxy", 1);
// app.disable("x-powered-by");

// const whitelist = ["http://localhost:5173"];

// const corsOptions = {
//   origin: function (origin, callback) {
//     if (whitelist.indexOf(origin) !== -1) {
//       callback(null, true);
//     } else {
//       callback(new Error("Not allowed by CORS"));
//     }
//   },
//   methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
//   allowedHeaders: ["Content-Type", "Authorization"],
// };

// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   limit: 1000,
//   keyGenerator: (req) => ipKeyGenerator(req.ip),
//   standardHeaders: "draft-8",
//   legacyHeaders: false,
//   message: "Too many requests, please try again after sometime",
// });

// app.use(limiter);

// app.use(cors());

// // app.use((req, res, next) => {
// //   cors(corsOptions)(req, res, (err) => {
// //     if (err) {
// //       // Handle CORS error gracefully
// //       if (err.message === "Not allowed by CORS") {
// //         // console.warn(`Blocked CORS request from origin: ${req.headers.origin}`);
// //         return res
// //           .status(403)
// //           .json({ error: "CORS policy does not allow this origin" });
// //       }

// //       return next(err);
// //     }

// //     next();
// //   });
// // });

// app.use(
//   helmet({
//     contentSecurityPolicy: {
//       directives: {
//         defaultSrc: ["'self'"],
//         scriptSrc: ["'self'"],
//       },
//     },
//     referrerPolicy: { policy: "strict-origin-when-cross-origin" },
//     frameguard: { action: "deny" },
//     xssFilter: true,
//     noSniff: true,
//     hsts: { maxAge: 63072000, includeSubDomains: true, preload: true },
//   })
// );

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.get("/health", (req, res) => res.status(200).send("OK"));

// // API Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/chats", chatRoutes);

// // Socket.IO Handler
// handleSocketConnections(io);

// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: `Route not found: ${req.originalUrl}`,
//   });
// });

// const port = process.env.PORT || 5000;

// app.listen(port, () => {
//   console.log(`Server is running on port number ${port}`);
// });

// server.mjs

import http from "http";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit, ipKeyGenerator } from "express-rate-limit";
import dotenv from "dotenv";
dotenv.config();
import dbconfig from "./Config/dbConfig.mjs";
import { Server } from "socket.io";
import authRoutes from "./routes/authRoutes.mjs";
import chatRoutes from "./routes/chatRoutes.mjs";
import { handleSocketConnections } from "./socket/socketHandler.mjs";

const app = express();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Await the database connection before starting the server
dbconfig();

app.set("trust proxy", 1);
app.disable("x-powered-by");

const whitelist = ["http://localhost:5173"];

const corsOptions = {
  origin: function (origin, callback) {
    if (whitelist.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 1000,
  keyGenerator: (req) => ipKeyGenerator(req.ip),
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: "Too many requests, please try again after sometime",
});

app.use(limiter);
app.use(cors(corsOptions)); // Use the correctly configured CORS middleware

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
      },
    },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    frameguard: { action: "deny" },
    xssFilter: true,
    noSniff: true,
    hsts: { maxAge: 63072000, includeSubDomains: true, preload: true },
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => res.status(200).send("OK"));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/chats", chatRoutes);

// Socket.IO Handler
handleSocketConnections(io);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

const port = process.env.PORT || 5000;

// Correctly listen on the HTTP server to handle both Express and Socket.IO
server.listen(port, () => {
  console.log(`Server is running on port number ${port}`);
});