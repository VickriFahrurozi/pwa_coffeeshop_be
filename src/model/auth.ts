import bcrypt from "bcrypt";
import { prisma } from "../utils/prisma.js";

type dataCreateUsers = {
  name: string;
  username: string;
  password : string
}

type response = {
  status :number
  data: {};
  message: string
  
}


export const modelCreateUser = async (dataCreateUsers : dataCreateUsers) : Promise<response> => {
  const searchExistingUser = await prisma.users.findUnique({
    where: {
      username: dataCreateUsers.username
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
        name: dataCreateUsers.name,
        username: dataCreateUsers.username,
        password: await bcrypt.hash(dataCreateUsers.password, 10),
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

export const modelTestConnection = async (): Promise<void> => {
  await prisma.$queryRaw`SELECT 1`;
};