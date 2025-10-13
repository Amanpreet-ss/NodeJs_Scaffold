import { UserModel } from '../models/user.model';

export const getAllUsers = async () => {
    console.log('hiiiii')
    let users = await UserModel.find();
    console.log("users", users)
    return users
};
