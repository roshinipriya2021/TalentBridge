import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";

export const createMilestone = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { title, description } = req.body;

    const projectId = Number(req.params.id);

    const milestone = await prisma.milestone.create({
      data: {
        title,
        description,
        projectId,
      },
    });

    res.status(201).json(milestone);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
export const updateMilestoneStatus = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const milestoneId = Number(req.params.id);

    const { status } = req.body;

    const milestone = await prisma.milestone.update({
      where: {
        id: milestoneId,
      },
      data: {
        status,
      },
    });

    res.json(milestone);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
export const getProjectMilestones = async (
  req: any,
  res: any
) => {
  try {
    const projectId = Number(req.params.id);

    const milestones = await prisma.milestone.findMany({
      where: {
        projectId,
      },
    });

    res.json(milestones);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};