import type { Request, Response } from "express";
import {
  modelCreateUser,
  modelGetUser,
  modelGetUserById,
  modelDeleteUser,
  modalUpdateUser
} from "../model/users.js";
import { createUserSchema, getUserQuerySchema , getUserParamsSchema ,updateUserBodySchema} from "../utils/types.js";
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

    const { name, username, password , isOwner } = validation.data;
    const dataCreateUsers = await modelCreateUser({ name , username, password , isOwner });
    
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
export const getUserById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validation = getUserParamsSchema.safeParse(req.params);
        if (!validation.success) {
            res.status(400).json(DataConverter({
              status: 400,
              message: validation.error.issues[0]?.message ?? "Invalid ID",
              data : []
            }));
            return;
          }

    const dataGetUsers = await modelGetUserById(validation.data)
    
    res.status(dataGetUsers.status).json(DataConverter(dataGetUsers))

    return
  }
  catch (error) {
    res.status(500).json(DataConverter({status : 500 , message : "INTERNAL SERVER ERROR" ,data : []}))
  }
};
export const deleteUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validation = getUserParamsSchema.safeParse(req.params);
        if (!validation.success) {
            res.status(400).json(DataConverter({
              status: 400,
              message: validation.error.issues[0]?.message ?? "Invalid ID",
              data : []
            }));
            return;
          }

    const dataGetUsers = await modelDeleteUser(validation.data)
    
    res.status(dataGetUsers.status).json(DataConverter(dataGetUsers))

    return
  }
  catch (error) {
    res.status(500).json(DataConverter({status : 500 , message : "INTERNAL SERVER ERROR" ,data : []}))
  }
};
export const updateUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const paramsValidation = getUserParamsSchema.safeParse(req.params);
        if (!paramsValidation.success) {
            res.status(400).json(DataConverter({
              status: 400,
              message: paramsValidation.error.issues[0]?.message ?? "Invalid ID",
              data : []
            }));
            return;
    }
    const bodyValidation = updateUserBodySchema.safeParse(req.body);
        if (!bodyValidation.success) {
            res.status(400).json(DataConverter({
              status: 400,
              message: bodyValidation.error.issues[0]?.message ?? "Invalid Data",
              data : []
            }));
            return;
    }
    
    const dataGetUsers = await modalUpdateUser({...paramsValidation.data,...bodyValidation.data})
    
    res.status(dataGetUsers.status).json(DataConverter(dataGetUsers))

    return
  }
  catch (error) {
    res.status(500).json(DataConverter({status : 500 , message : "INTERNAL SERVER ERROR" ,data : []}))
  }
};