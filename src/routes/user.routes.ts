import express from 'express';
import { fetchUsers, fetchUserById, createUser, updateUser, deleteUser } from '../controllers/user.controller';
import { API_URL } from '../enum/enum';

const router = express.Router();

router.get(API_URL.USERS, fetchUsers);
router.get(API_URL.USER_BY_ID, fetchUserById);
router.post(API_URL.CREATE_USER, createUser);
router.put(API_URL.USER_BY_ID, updateUser);
router.delete(API_URL.USER_BY_ID, deleteUser);

export default router;