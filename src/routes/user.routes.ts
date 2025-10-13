import express from 'express';
import { fetchUsers } from '../controllers/user.controller';
import { API_URL } from '../enum/enum';

const router = express.Router();

router.get(API_URL.GET_USERS, fetchUsers);

export default router;