import bcrypt from "bcrypt";
import { prisma } from "../utils/prisma.js";
import {
  createUserDataSchema,
  getUserQuerySchema,
  type DataCreateUsers,
  type DataGetUsers,
} from "../utils/types.js";

type response = {
  status :number
  data: {};
  message: string
}


export const modelCreateUser = async (dataCreateUsers: DataCreateUsers): Promise<response> => {
  const validatedData = createUserDataSchema.parse(dataCreateUsers);
  const searchExistingUser = await prisma.users.findUnique({
    where: {
      username: validatedData.username
    }
  })

  if (searchExistingUser) {
    return {
      status: 409,
      data: {},
      message: "User Already Exist!!"
    }
  }
  else {
    const createUsers = await prisma.users.create({
      data: {
        name: validatedData.name,
        username: validatedData.username,
        password: await bcrypt.hash(validatedData.password, 10),
      }
    })
    const { password: _password, ...dataResponse } = createUsers  

    return {
      status: 200,
      data: dataResponse,
      message:"Success"
    }
  }

};

export const modelGetUser = async (dataGetUsers: DataGetUsers): Promise<response> => {
  const validatedQuery = getUserQuerySchema.parse(dataGetUsers);
  const page = Math.max(1, Number(validatedQuery.page) || 1);
  const limit = Math.max(1, Number(validatedQuery.limit) || 10);

  const getUser = await prisma.users.findMany({
    where: {
      ...(validatedQuery.id && {
        id: Number(validatedQuery.id)
      }),
      deleted_at : null
    },
    skip: (page - 1) * limit,
    take: limit
  });

  return {
    status: 200,
    data: getUser,
    message: "Success"
  };
  }