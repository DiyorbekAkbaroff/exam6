import { Router } from 'express';
import {
  addStudentToGroup,
  removeStudentFromGroup,
  getStudentGroups,
  getGroupStudents,
} from '../controllers/groupStudentController';

const router = Router();

router.post('/add', addStudentToGroup);
router.post('/remove', removeStudentFromGroup);
router.get('/student/:studentId', getStudentGroups);
router.get('/group/:groupId', getGroupStudents);

export default router;
