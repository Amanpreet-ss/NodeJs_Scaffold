import { Request, Response } from 'express';
import { getAllUsers, create, update, delete_user, getUserById } from '../services/user.service';
import { STATUS_CODE, MESSAGES } from '../enum/enum';

export const fetchUsers = async (req: Request, res: Response) => {
    try {
        const users = await getAllUsers();
        res.status(STATUS_CODE.SUCCESS).json(users);
    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({ message: MESSAGES.ERROR_FETCHING_USERS });
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email } = req.body;
        const user = await create({ name, email });
        res.status(STATUS_CODE.SUCCESS).json(user);
    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({ message: MESSAGES.ERROR_CREATING_USER });
    }
};

export const fetchUserById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await getUserById(id);
        if (!user) return res.status(404).json({ message: MESSAGES.USER_NOT_FOUND });
        res.status(STATUS_CODE.SUCCESS).json(user);
    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({ message: MESSAGES.ERROR_FETCHING_USERS });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        const user = await update(id, updateData);
        if (!user) return res.status(404).json({ message: MESSAGES.USER_NOT_FOUND });
        res.status(STATUS_CODE.SUCCESS).json(user);
    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({ message: MESSAGES.ERROR_UPDATING_USER });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await delete_user(id);
        if (!user) return res.status(404).json({ message: MESSAGES.USER_NOT_FOUND });
        res.status(STATUS_CODE.SUCCESS).json({ message: MESSAGES.USER_DELETED });
    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({ message: MESSAGES.ERROR_DELETING_USER });
    }
};
