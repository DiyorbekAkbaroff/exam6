import { Request, Response } from 'express';
import { Group, Teacher, User, Student } from '../models';
import { createGroupSchema, updateGroupSchema, groupIdSchema } from '../validators/groupValidators';

export const createGroup = async (req: Request, res: Response) => {
  try {
    const validatedData = createGroupSchema.parse(req.body);
    
    const teacher = await Teacher.findByPk(validatedData.teacher_id);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found',
      });
    }

    const group = await Group.create(validatedData);

    res.status(201).json({
      success: true,
      data: group,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create group',
    });
  }
};

export const getAllGroups = async (req: Request, res: Response) => {
  try {
    const groups = await Group.findAll({
      include: [
        {
          model: Teacher,
          as: 'teacher',
          include: [
            {
              model: User,
              as: 'user',
              attributes: { exclude: ['password'] },
            },
          ],
        },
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

    res.json({
      success: true,
      data: groups,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch groups',
    });
  }
};

export const getGroupById = async (req: Request, res: Response) => {
  try {
    const { id } = groupIdSchema.parse(req.params);

    const group = await Group.findByPk(id, {
      include: [
        {
          model: Teacher,
          as: 'teacher',
          include: [
            {
              model: User,
              as: 'user',
              attributes: { exclude: ['password'] },
            },
          ],
        },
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
      message: error.message || 'Failed to fetch group',
    });
  }
};

export const updateGroup = async (req: Request, res: Response) => {
  try {
    const { id } = groupIdSchema.parse(req.params);
    const validatedData = updateGroupSchema.parse(req.body);

    const group = await Group.findByPk(id);
    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      });
    }

    if (validatedData.teacher_id) {
      const teacher = await Teacher.findByPk(validatedData.teacher_id);
      if (!teacher) {
        return res.status(404).json({
          success: false,
          message: 'Teacher not found',
        });
      }
    }

    await group.update(validatedData);

    res.json({
      success: true,
      data: group,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update group',
    });
  }
};

export const deleteGroup = async (req: Request, res: Response) => {
  try {
    const { id } = groupIdSchema.parse(req.params);

    const group = await Group.findByPk(id);
    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      });
    }

    await group.destroy();

    res.json({
      success: true,
      message: 'Group deleted successfully',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to delete group',
    });
  }
};
