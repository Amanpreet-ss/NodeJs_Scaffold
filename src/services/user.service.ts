import { UserModel } from '../models/user.model';

export const getAllUsers = async () => {
    console.log('hiiiii')
    let users = await UserModel.find();
    console.log("users", users)
    return users
};

export const create = async (userData: { name: string; email: string }) => {
    const user = new UserModel(userData);
    return await user.save();
};

export const getUserById = async (id: string) => {
    const user = await UserModel.findById(id);
    return user;
};

export const update = async (id: string, updateData: Partial<{ name: string; email: string }>) => {
    const user = await UserModel.findByIdAndUpdate(id, updateData, { new: true });
    return user;
};

export const delete_user = async (id: string) => {
    const result = await UserModel.findByIdAndDelete(id);
    return result;
};
