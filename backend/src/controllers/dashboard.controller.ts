import { Request, Response } from "express";
import prisma from "../config/prisma";

import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getDashboardStats = async (
  req: Request,
  res: Response
) => {
  try {
    const totalUsers = await prisma.user.count();

    const totalClients = await prisma.user.count({
      where: {
        role: "CLIENT",
      },
    });

    const totalFreelancers =
      await prisma.user.count({
        where: {
          role: "FREELANCER",
        },
      });

    const totalProjects =
      await prisma.project.count();

    const totalBids =
      await prisma.bid.count();

    const totalContracts =
      await prisma.contract.count();

    const totalMilestones =
      await prisma.milestone.count();

    const totalReviews =
      await prisma.review.count();

    const totalNotifications =
      await prisma.notification.count();

    res.json({
      totalUsers,
      totalClients,
      totalFreelancers,
      totalProjects,
      totalBids,
      totalContracts,
      totalMilestones,
      totalReviews,
      totalNotifications,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};