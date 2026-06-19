import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";

export const createBid = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { amount, coverLetter, estimatedTime } = req.body;

    const projectId = Number(req.params.id);

    const bid = await prisma.bid.create({
      data: {
        amount,
        coverLetter,
        estimatedTime,
        projectId,
        freelancerId: req.user.id,
      },
    });

    res.status(201).json(bid);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};
export const getProjectBids = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const projectId = Number(req.params.id);

    const bids = await prisma.bid.findMany({
      where: {
        projectId,
      },
      include: {
        freelancer: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    res.json(bids);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
export const acceptBid = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const bidId = Number(req.params.id);

    const bid = await prisma.bid.findUnique({
      where: {
        id: bidId,
      },
    });

    if (!bid) {
      return res.status(404).json({
        message: "Bid not found",
      });
    }

    const updatedBid = await prisma.bid.update({
      where: {
        id: bidId,
      },
      data: {
        status: "ACCEPTED",
      },
    });

    await prisma.project.update({
      where: {
        id: bid.projectId,
      },
      data: {
        status: "IN_PROGRESS",
      },
    });
    await prisma.contract.create({
  data: {
    projectId: bid.projectId,
    freelancerId: bid.freelancerId,
  },
});
await prisma.notification.create({
  data: {
    userId: bid.freelancerId,
    title: "Bid Accepted",
    message: "Your bid has been accepted.",
  },
});
    
    res.json({
      message: "Bid accepted successfully",
      bid: updatedBid,
    });
    
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
export const rejectBid = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const bidId = Number(req.params.id);

    const bid = await prisma.bid.findUnique({
      where: {
        id: bidId,
      },
    });

    if (!bid) {
      return res.status(404).json({
        message: "Bid not found",
      });
    }

    const updatedBid = await prisma.bid.update({
      where: {
        id: bidId,
      },
      data: {
        status: "REJECTED",
      },
    });

    res.json({
      message: "Bid rejected successfully",
      bid: updatedBid,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};