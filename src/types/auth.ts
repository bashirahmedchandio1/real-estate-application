export interface IUser {
    _id: string;
    name: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
    createdAt: Date;
}

export interface JWTPayload {
    userId: string;
    email: string;
    name: string;
    role: 'user' | 'admin';
}

export interface AuthResponse {
    success: boolean;
    user?: {
        id: string;
        name: string;
        email: string;
        role: 'user' | 'admin';
    };
    message?: string;
}
