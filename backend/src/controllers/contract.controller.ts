import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";

export const submitDeliverable = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const contractId = Number(req.params.id);

    const { deliverableUrl, submissionNotes } =
      req.body;

    const contract = await prisma.contract.update({
      where: {
        id: contractId,
      },
      data: {
        deliverableUrl,
        submissionNotes,
        status: "SUBMITTED",
      },
    });

    res.json({
      message: "Deliverable submitted successfully",
      contract,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const approveDeliverable = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const contract = await prisma.contract.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        status: "APPROVED",
      },
    });

    res.json({
      message: "Deliverable approved",
      contract,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const requestChanges = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const contract = await prisma.contract.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        status: "CHANGES_REQUESTED",
      },
    });
    await prisma.notification.create({
  data: {
    userId: contract.freelancerId,
    title: "Deliverable Approved",
    message:
      "Your deliverable has been approved.",
  },
});

    res.json({
      message: "Changes requested",
      contract,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};