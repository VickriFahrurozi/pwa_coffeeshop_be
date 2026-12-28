import type { Request, Response } from "express";
import {
  modelCreateUser,
  modelGetUser,
} from "../model/users.js";
import { createUserSchema, getUserQuerySchema } from "../utils/types.js";
import type { DataCreateUsers } from "../utils/types.js";
import { DataConverter } from "../utils/helper.js";

export const createUser = async (
  req: Request<{},{},DataCreateUsers>,
  res: Response
): Promise<void> => {
  try {
    const validation = createUserSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json(DataConverter({
        status: 400,
        data: {},
        message: validation.error.issues[0]?.message ?? "Invalid request",
      }))
      return;
    }

    const { name, username, password } = validation.data;
    const dataCreateUsers = await modelCreateUser({ name , username, password })
    
    res.status(dataCreateUsers.status).json(DataConverter(dataCreateUsers))
  }
  catch (error) {
    res.status(500).json(DataConverter({status : 500 , message : "INTERNAL SERVER ERROR" , data : {}}))
  }
};
export const getUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validation = getUserQuerySchema.safeParse(req.query);
    if (!validation.success) {
      res.status(400).json(DataConverter({
        status: 400,
        message: validation.error.issues[0]?.message ?? "Invalid query",
        data : []
      }));
      return;
    }

    const dataGetUsers = await modelGetUser(validation.data)
    
    res.status(dataGetUsers.status).json(DataConverter(dataGetUsers))
  }
  catch (error) {
    res.status(500).json(DataConverter({status : 500 , message : "INTERNAL SERVER ERROR" ,data : []}))
  }
};