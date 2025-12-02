import { prisma } from "../../config/prisma";
import { Request, Response } from "express";


export const testUser = async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
};
