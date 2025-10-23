import jwt, { SignOptions, Secret } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret_in_prod';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

export const generateJWT = (payload: Record<string, any>) => {
    const secret: Secret = JWT_SECRET as Secret;
    const options: SignOptions = { expiresIn: JWT_EXPIRES_IN as SignOptions['expiresIn'] };
    return jwt.sign(payload as any, secret, options);
};

export const verifyJWT = (token: string) => {
    try {
        if (!token) throw new Error('No token provided');
        // Accept tokens with or without Bearer prefix
        const cleaned = token.startsWith('Bearer ') ? token.slice(7) : token;
        const decoded = jwt.verify(cleaned, JWT_SECRET as Secret);
        return { valid: true, payload: decoded };
    } catch (error: any) {
        return { valid: false, error };
    }
};
