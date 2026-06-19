import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";

export const sendMessage = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { receiverId, content } = req.body;

    const message = await prisma.message.create({
      data: {
        senderId: req.user.id,
        receiverId,
        content,
      },
    });

    res.status(201).json(message);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getMessages = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const otherUserId = Number(req.params.userId);

    const messages =
      await prisma.message.findMany({
        where: {
          OR: [
            {
              senderId: req.user.id,
              receiverId: otherUserId,
            },
            {
              senderId: otherUserId,
              receiverId: req.user.id,
            },
          ],
        },
        orderBy: {
          createdAt: "asc",
        },
      });

    res.json(messages);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};