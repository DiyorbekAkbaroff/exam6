import { Router } from 'express';
import userRoutes from './userRoutes';
import groupRoutes from './groupRoutes';
import groupStudentRoutes from './groupStudentRoutes';

const router = Router();

router.use('/users', userRoutes);
router.use('/groups', groupRoutes);
router.use('/group-students', groupStudentRoutes);

export default router;
