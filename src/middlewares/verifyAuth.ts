
import { Request, Response, NextFunction } from 'express';
import { verifyJWT } from '../services/jwtService';

export const verify = (req: Request, res: Response, next: NextFunction) => {
    try {
        const endpoint = `${req.method} ${req.originalUrl}`;

        const authHeader = req.header('Authorization') || '';
        const result = verifyJWT(authHeader);
        if (!result.valid) {
            console.log(`JWT verification failed for endpoint: ${endpoint}`);
            return res.status(401).send({ status: 'failure', message: 'Invalid User' });
        }

        // attach payload to request for downstream handlers
        (req as any).user = result.payload;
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