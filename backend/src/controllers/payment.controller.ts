import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";

export const fundWallet = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { amount } = req.body;

    const payment = await prisma.payment.create({
      data: {
        amount,
        status: "FUNDED",
        clientId: req.user.id,
      },
    });

    res.status(201).json(payment);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const createEscrow = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { amount } = req.body;

    const payment = await prisma.payment.create({
      data: {
        amount,
        status: "ESCROW",
        clientId: req.user.id,
      },
    });

    res.status(201).json(payment);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const releasePayment = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const paymentId = Number(req.params.id);

    const payment = await prisma.payment.update({
      where: {
        id: paymentId,
      },
      data: {
        status: "RELEASED",
      },
    });

    res.json({
      message: "Payment released",
      payment,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getPaymentHistory = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const payments = await prisma.payment.findMany({
      where: {
        clientId: req.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(payments);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};