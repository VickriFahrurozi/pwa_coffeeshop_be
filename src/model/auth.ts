import bcrypt from "bcrypt";
import Jwt from "jsonwebtoken";
import { Prisma } from "../../generated/prisma/client.js";
import { prisma } from "../utils/prisma.js";
import {
  loginSchema,
  type DataLogin,
} from "../utils/types.js";
import { env } from "node:process";

type Response<T> = {
  status :number
  data: T;
  message: string
}


export const modelLogin = async (DataLogin: DataLogin): Promise<Response<object>> => {
  const validatedData = loginSchema.parse(DataLogin);
  const searchUser = await prisma.users.findFirst({
    where: {
      username: validatedData.username,
      deleted_at : null
    },
    select: {
      password: true,
      id: true,
      role: true,
      username: true,
      token_version : true
    }
  })

  if (!searchUser) {
    return {
      status: 400,
      data: {},
      message: "Username or Password Incorrect !"
    }
  }
  else {
    const verifyPassword = await bcrypt.compare(DataLogin.password, searchUser.password)
    if (!verifyPassword) {
       return {
      status: 400,
      data: {},
      message: "Username or Password Incorrect !"
    }
    }
    else {
      const jwtSecret = env.JWT_SECRET;
      if (!jwtSecret) {
        throw new Error("JWT_SECRET is required");
      }

      const updatedUser = await prisma.users.update({
        where: {
          username: searchUser.username
        },
        data: {
          token_version: {
            increment: 1
          }
        },
        select: {
          token_version: true
        }
      }).catch((error: unknown) => {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          return null;
        }

        throw error;
      });

      if (!updatedUser) {
        return {
        status: 400,
        data: {},
        message: "Username or Password Incorrect !"
        };
      }

      const token = Jwt.sign({
        id: searchUser.id,
        username: searchUser.username,
        role: searchUser.role,
        token_version: updatedUser.token_version
      },
      jwtSecret,
      {
      expiresIn : "1d"
      }
      )
      const data = {
        token: token,
        username: searchUser.username,
        id: searchUser.id,
        role : searchUser.role
      }
      return {
      status: 200,
      data: data,
      message: "Success"
    };
    }
  }
};
