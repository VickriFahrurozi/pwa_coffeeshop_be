import type { Request, Response } from "express";
import { testConnection as checkConnection } from "../model/auth.js";

export const testConnection = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    await checkConnection();

    res.status(200).json({
      success: true,
      message: "DB Connected With Express",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "DB Failed To Connect With Express",
    });
  }
};