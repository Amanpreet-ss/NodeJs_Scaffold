import { verifyJWTToken } from '../services/apiService';
import { Request, Response, NextFunction } from 'express';

export const verify = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const endpoint = `${req.method} ${req.originalUrl}`;

        let JWTresult = await verifyJWTToken(req.header('Authorization') || '', req.header('host') || '');
        if (JWTresult === 'Not Authorized') {
            console.log(`JWT verification failed for endpoint: ${endpoint}`);
            return res.status(401).send({ status: "failure", message: "Invalid User" });
        }
        next();

    } catch (error: any) {
        const endpoint = `${req.method} ${req.originalUrl}`;
        console.error(`Error verifying JWT for endpoint: ${endpoint}. Error type: ${error.name}`);
        res.status(500).json({
            status: 'failure',
            message: 'Internal server error'
        });
    }
};