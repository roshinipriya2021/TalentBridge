import express from "express";
import cors from "cors";
import path from "path";
import authRoutes from "./routes/auth.routes";
import projectRoutes from "./routes/project.routes";
import { authenticate } from "./middleware/auth.middleware";
import { authorize } from "./middleware/role.middleware";
import bidRoutes from "./routes/bid.routes";
import milestoneRoutes from "./routes/milestone.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import reviewRoutes from "./routes/review.routes";
import contractRoutes from "./routes/contract.routes";
import notificationRoutes from "./routes/notification.routes";
import adminRoutes from "./routes/admin.routes";
import messageRoutes from "./routes/message.routes";
import http from "http";
import { Server } from "socket.io";
import profileRoutes from "./routes/profile.routes";
import paymentRoutes from "./routes/payment.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "../uploads")
  )
);
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", bidRoutes);
app.use("/api", milestoneRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/contracts", contractRoutes);
app.use(
  "/api/notifications",
  notificationRoutes
);
app.use("/api/admin", adminRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/profile", profileRoutes);
app.use(
  "/api/payments",
  paymentRoutes
);
app.get("/", (req, res) => {
  res.send("TalentBridge Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("sendMessage", (message) => {
    io.emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get(
  "/client-test",
  authenticate,
  authorize("CLIENT"),
  (req, res) => {
    res.json({
      message: "Welcome Client",
    });
  }
);