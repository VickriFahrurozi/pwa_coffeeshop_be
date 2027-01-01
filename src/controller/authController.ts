import type { Request, Response } from "express";
import {
  modelLogin
} from "../model/auth.js";
import { loginSchema} from "../utils/types.js";
import type { DataLogin } from "../utils/types.js";
import { DataConverter } from "../utils/helper.js";

export const login = async (
  req: Request<{},{},DataLogin>,
  res: Response
): Promise<void> => {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json(DataConverter({
        status: 400,
        data: {},
        message: validation.error.issues[0]?.message ?? "Invalid Request",
      }))
      return;
    }

    const dataLoginUsers = await modelLogin(validation.data)
    
    res.status(dataLoginUsers.status).json(DataConverter(dataLoginUsers))
  }
  catch (error) {
    res.status(500).json(DataConverter({status : 500 , message : "INTERNAL SERVER ERROR" , data : {}}))
  }
};
