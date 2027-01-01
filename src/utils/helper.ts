import Jwt from "jsonwebtoken"
import { env } from "node:process";
import type { NextFunction, Request, Response } from "express";
import { prisma } from "../utils/prisma.js";

type returnData = {
    status: number,
    data: unknown,
    message: string,
    isNeedPagination?: Boolean,
    dataPagination?:dataPagination
}

type dataPagination = {
    currentPage: number,
    nextPage: Boolean,
    pageCount: number,
    perPage: number,
    prevPage: Boolean,
    totalCount:number
}

export const DataConverter = ({ status, data, message, isNeedPagination = false , dataPagination}: returnData) => {
    let Pagination : Partial<dataPagination> = {}
    if (isNeedPagination) {
        
    }
    let results = {
        data: data,
        meta: {
            status: status,
            message: message ,
            isSuccess : status === 200
        }
    }
    return results
}

export const VerifyUser = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => { 
    const authorization = req.headers.authorization;
    const [scheme, token] = authorization?.split(/\s+/, 2) ?? [];
    if (scheme?.toLowerCase() !== "bearer" || !token) {
        res.status(401).json(DataConverter({
            status: 401,
            data: {},
            message: "Missing or invalid Authorization header"
        }));
        return
    }

    const secret = env.JWT_SECRET;
    if (!secret) {
        res.status(500).json(DataConverter({
            status: 500,
            data: {},
            message: "Internal server error"
        }));
        return;
    }

    let dataToken: string | Jwt.JwtPayload;
    try {
        dataToken = Jwt.verify(token, secret);
    } catch (error) {
        if (error instanceof Jwt.JsonWebTokenError) {
            res.status(401).json(DataConverter({
                status: 401,
                data: {},
                message: "Invalid or expired token"
            }));
            return;
        }
        next(error);
        return;
    }

    if (
        typeof dataToken === "string" ||
        typeof dataToken.username !== "string" ||
        typeof dataToken.token_version !== "number"
    ) {
        res.status(401).json(DataConverter({
            status: 401,
            data: {},
            message: "Invalid token payload"
        }));
        return;
    }

    const tokenVersionCheck = await prisma.users.findFirst({
        where: {
            username: dataToken.username,
            deleted_at: null
        },
        select: {
            token_version: true
        }
    });

    if (!tokenVersionCheck || tokenVersionCheck.token_version !== dataToken.token_version) {
        res.status(401).json(DataConverter({
            status: 401,
            data: {},
            message: "Invalid or expired token"
        }));
        return;
    }
    if (dataToken.role.toLowerCase() !== 'owner') {
        res.status(403).json(DataConverter({
            status: 403,
            data: {},
            message: "Access Denied"
        }));
        return;
    }

    next();
}