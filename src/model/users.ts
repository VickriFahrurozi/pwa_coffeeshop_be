import bcrypt from "bcrypt";
import { prisma } from "../utils/prisma.js";
import {
  createUserDataSchema,
  getUserQuerySchema,
  type DataCreateUsers,
  type DataGetUsers,
  type DataGetUsersById,
  type DataUpdateUsers
} from "../utils/types.js";

type Response<T> = {
  status :number
  data: T;
  message: string
}


export const modelCreateUser = async (dataCreateUsers: DataCreateUsers): Promise<Response<object>> => {
  const validatedData = createUserDataSchema.parse(dataCreateUsers);
  const searchExistingUser = await prisma.users.findFirst({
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
      if (dataResponse != null) {
    return {
      status: 200,
      data: dataResponse,
      message: "Success"
    };
  } else {
   return {
      status: 400,
      data: {},
      message: "Failed"
    };
  }
  }
};

export const modelGetUser = async (dataGetUsers: DataGetUsers): Promise<Response<object[]>> => {
  const validatedQuery = getUserQuerySchema.parse(dataGetUsers);
  const page = Math.max(1, Number(validatedQuery.page) || 1);
  const limit = Math.max(1, Number(validatedQuery.limit) || 10);

  const getUser = await prisma.users.findMany({
    where: {
      ...(validatedQuery.id && {
        id: validatedQuery.id
      }),
      deleted_at: null,

    ...(validatedQuery.search !== undefined && {
     OR: [
          { id: { contains: validatedQuery.search, mode: "insensitive" } },
          { username: { contains: validatedQuery.search, mode: "insensitive" } },
          { name: { contains: validatedQuery.search, mode: "insensitive" } },
        ]
    }),
    },
    select: {
      id: true,
      name: true,
      username: true,
      role: true,
      created_at: true,
      updated_at: true
    },
    
    skip: (page - 1) * limit,
    take: limit
  });
  if (getUser != null) {
    return {
      status: 200,
      data: getUser,
      message: "Success"
    };
  } else {
   return {
      status: 400,
      data: [],
      message: "Failed"
    };
  }
}
  
export const modelGetUserById = async (dataGetUsers: DataGetUsersById): Promise<Response<object>> => { 
  const getUserById = await prisma.users.findUnique({
    where: {
      id : dataGetUsers.id ,
      deleted_at : null
    },
    select: {
      id: true,
      name: true,
      username: true,
      role: true,
      created_at: true,
      updated_at: true
    },
  });

 if (getUserById != null) {
    return {
      status: 200,
      data: getUserById,
      message: "Success"
    };
  } else {
   return {
      status: 404,
      data: {},
      message: "User not found"
    };
  }
  }
  
export const modelDeleteUser = async (dataGetUsers: DataGetUsersById): Promise<Response<object>> => { 
  const existingUser = await prisma.users.findFirst({
    where: {
      id: dataGetUsers.id,
      deleted_at: null
    },
    select: {
      id: true
    }
  });

  if (!existingUser) {
    return {
      status: 404,
      data: {},
      message: "User not found"
    };
  }

  const DeleteUser = await prisma.users.update({
    where: {
      id : dataGetUsers.id ,
      deleted_at : null
    },
    data: {
     deleted_at : new Date()
   }
  });
  if (DeleteUser != null) {
    return {
      status: 200,
      data: {},
      message: "Success"
    };
  } else {
   return {
      status: 400,
      data: {},
      message: "Failed"
    };
  }
}
export const modalUpdateUser = async (dataUpdateUsers: DataUpdateUsers): Promise<Response<object>> => {
  const newDataUsers = {
  ...(dataUpdateUsers.name !== undefined && { name: dataUpdateUsers.name }),
  ...(dataUpdateUsers.username !== undefined && { username: dataUpdateUsers.username }),
  ...(dataUpdateUsers.role !== undefined && { role: dataUpdateUsers.role }),
};
  const existingUser = await prisma.users.findFirst({
    where: {
      id: dataUpdateUsers.id,
      deleted_at: null
    },
    select: {
      id: true
    }
  });

  if (!existingUser) {
    return {
      status: 404,
      data: {},
      message: "User not found"
    };
  }

  const UpdateUsers = await prisma.users.update({
    where: {
      id : dataUpdateUsers.id ,
      deleted_at : null
    },
    data: newDataUsers,
    select: {
      id: true,
      name: true,
      username: true,
      role: true,
      created_at: true,
      updated_at: true
    },
  });
  if (UpdateUsers != null) {
    return {
      status: 200,
      data: UpdateUsers,
      message: "Success"
    };
  } else {
   return {
      status: 400,
      data: {},
      message: "Failed"
    };
  }
}