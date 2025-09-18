import { Request, Response } from 'express';
import { GroupStudent, Student, Group, User } from '../models';
import { addStudentToGroupSchema, removeStudentFromGroupSchema } from '../validators/groupStudentValidators';

export const addStudentToGroup = async (req: Request, res: Response) => {
  try {
    const validatedData = addStudentToGroupSchema.parse(req.body);

    const student = await Student.findByPk(validatedData.student_id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    const group = await Group.findByPk(validatedData.group_id);
    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      });
    }

    const existingRelation = await GroupStudent.findOne({
      where: {
        student_id: validatedData.student_id,
        group_id: validatedData.group_id,
      },
    });

    if (existingRelation) {
      return res.status(400).json({
        success: false,
        message: 'Student is already in this group',
      });
    }

    const groupStudent = await GroupStudent.create(validatedData);

    res.status(201).json({
      success: true,
      data: groupStudent,
      message: 'Student added to group successfully',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to add student to group',
    });
  }
};

export const removeStudentFromGroup = async (req: Request, res: Response) => {
  try {
    const validatedData = removeStudentFromGroupSchema.parse(req.body);

    const groupStudent = await GroupStudent.findOne({
      where: {
        student_id: validatedData.student_id,
        group_id: validatedData.group_id,
      },
    });

    if (!groupStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student is not in this group',
      });
    }

    await groupStudent.destroy();

    res.json({
      success: true,
      message: 'Student removed from group successfully',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to remove student from group',
    });
  }
};

export const getStudentGroups = async (req: Request, res: Response) => {
  try {
    const studentId = parseInt(req.params.studentId);
    if (isNaN(studentId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID',
      });
    }

    const student = await Student.findByPk(studentId, {
      include: [
        {
          model: Group,
          as: 'groups',
          through: { attributes: [] },
          include: [
            {
              model: Student,
              as: 'students',
              through: { attributes: [] },
              include: [
                {
                  model: User,
                  as: 'user',
                  attributes: { exclude: ['password'] },
                },
              ],
            },
          ],
        },
      ],
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.json({
      success: true,
      data: student,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch student groups',
    });
  }
};

export const getGroupStudents = async (req: Request, res: Response) => {
  try {
    const groupId = parseInt(req.params.groupId);
    if (isNaN(groupId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid group ID',
      });
    }

    const group = await Group.findByPk(groupId, {
      include: [
        {
          model: Student,
          as: 'students',
          through: { attributes: [] },
          include: [
            {
              model: User,
              as: 'user',
              attributes: { exclude: ['password'] },
            },
          ],
        },
      ],
    });

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      });
    }

    res.json({
      success: true,
      data: group,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch group students',
    });
  }
};
