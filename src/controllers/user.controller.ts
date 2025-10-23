import { Request, Response } from 'express';
import { getAllUsers, createUser, updateUser, deleteUser, getUserById } from '../services/user.service';

export const fetchUsers = async (req: Request, res: Response) => {
    try {
        const users = await getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users' });
    }
};

export const createUserController = async (req: Request, res: Response) => {
    try {
        const { name, email } = req.body;
        const user = await createUser({ name, email });
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error creating user' });
    }
};

export const fetchUserById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await getUserById(id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user' });
    }
};

export const updateUserController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        const user = await updateUser(id, updateData);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error updating user' });
    }
};

export const deleteUserController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await deleteUser(id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json({ message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user' });
    }
};
