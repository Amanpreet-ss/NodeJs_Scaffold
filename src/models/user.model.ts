import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    user_avatar: [];
}

const UserSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    user_avatar: [{
        key: String,
        value: String,
        avatar_code: Number
    }],
},
    {
        timestamps: { createdAt: 'created_date', updatedAt: 'modified_date' },
        versionKey: false,
        collection: 'users'
    });

export const UserModel = mongoose.model<IUser>('User', UserSchema);
