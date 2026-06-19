import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";

export const createReview = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { freelancerId, rating, comment } =
      req.body;

    const review = await prisma.review.create({
      data: {
        freelancerId,
        clientId: req.user.id,
        rating,
        comment,
      },
    });
    await prisma.notification.create({
  data: {
    userId: freelancerId,
    title: "New Review",
    message: "You received a new review.",
  },
});

    res.status(201).json(review);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getUserReviews = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const freelancerId = Number(req.params.id);

    const reviews =
      await prisma.review.findMany({
        where: {
          freelancerId,
        },
        include: {
          client: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });

    res.json(reviews);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};