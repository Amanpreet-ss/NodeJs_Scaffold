import express from 'express';
import { fetchUsers, fetchUserById, createUserController, updateUserController, deleteUserController } from '../controllers/user.controller';
import { API_URL } from '../enum/enum';

const router = express.Router();

router.get(API_URL.GET_USERS, fetchUsers);
router.get(API_URL.GET_USER, fetchUserById);
router.post(API_URL.CREATE_USER, createUserController);
router.put(API_URL.UPDATE_USER, updateUserController);
router.delete(API_URL.DELETE_USER, deleteUserController);

export default router;