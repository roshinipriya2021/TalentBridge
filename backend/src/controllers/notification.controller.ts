import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";

export const getNotifications = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const notifications =
      await prisma.notification.findMany({
        where: {
          userId: req.user.id,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    res.json(notifications);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const markAsRead = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const notification =
      await prisma.notification.update({
        where: {
          id: Number(req.params.id),
        },
        data: {
          isRead: true,
        },
      });

    res.json(notification);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
export const createTestNotification = async (
  req: AuthRequest,
  res: Response
) => {
  const notification =
    await prisma.notification.create({
      data: {
        userId: 1,
        title: "Test Notification",
        message: "TalentBridge notifications working",
      },
    });

  res.json(notification);
};