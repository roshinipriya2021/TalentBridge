import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getDashboardStats = async (
  req: Request,
  res: Response
) => {
  try {
    const totalUsers = await prisma.user.count();

    const totalProjects = await prisma.project.count();

    const totalBids = await prisma.bid.count();

    const totalContracts = await prisma.contract.count();

    const totalMilestones = await prisma.milestone.count();

    res.json({
      totalUsers,
      totalProjects,
      totalBids,
      totalContracts,
      totalMilestones,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};