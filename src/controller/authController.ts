import type { Request, Response } from "express";
import {modelCreateUser , modelTestConnection} from "../model/auth.js";

type CreateUserRequest = {
  username: string;
  password: string;
  confirmPassword: string;
  name: string;
};

export const createUser = async (
  req: Request<{},{},CreateUserRequest>,
  res: Response
): Promise<void> => {
  try {
    const { username, password, name, confirmPassword } = req.body
    
    if (!username || !password || !name || !confirmPassword ) {
      res.status(400).json({ status: 400, message: "Error : missing fields!"})
      return
    }
    if (password !== confirmPassword) {
      res.status(400).json({ status: 400, message: "Error : Passwrod not match!"})
      return
    }
    if (password.length < 8) {
      res.status(400).json({ status: 400, message: "Error: Password must be more than 8 characters"})
      return 
    }

    const dataCreateUsers = await modelCreateUser({ name , username, password })
    
    res.status(dataCreateUsers.status).json(dataCreateUsers)
  }
  catch (error) {
    res.status(500).json({status : 500 , message : "INTERNAL SERVER ERROR"})
  }
};

export const testConnection = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    await modelTestConnection();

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