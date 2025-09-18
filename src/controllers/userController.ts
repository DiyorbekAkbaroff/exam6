import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { User, Teacher, Student } from '../models';
import { createUserSchema, updateUserSchema, userIdSchema } from '../validators/userValidators';

export const createUser = async (req: Request, res: Response) => {
  try {
    const validatedData = createUserSchema.parse(req.body);
  
    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    const user = await User.create({
      ...validatedData,
      password: hashedPassword,
    });

    if (validatedData.roles === 1) {
      await Teacher.create({ user_id: user.id });
    } else if (validatedData.roles === 2) {
      await Student.create({ user_id: user.id });
    }

    const { password, ...userWithoutPassword } = user.toJSON();
    res.status(201).json({
      success: true,
      data: userWithoutPassword,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create user',
    });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      include: [
        { model: Teacher, as: 'teacher' },
        { model: Student, as: 'student' },
      ],
    });

    res.json({
      success: true,
      data: users,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch users',
    });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = userIdSchema.parse(req.params);

    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] },
      include: [
        { model: Teacher, as: 'teacher' },
        { model: Student, as: 'student' },
      ],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch user',
    });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = userIdSchema.parse(req.params);
    const validatedData = updateUserSchema.parse(req.body);

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (validatedData.password) {
      validatedData.password = await bcrypt.hash(validatedData.password, 10);
    }

    await user.update(validatedData);

    const { password, ...userWithoutPassword } = user.toJSON();
    res.json({
      success: true,
      data: userWithoutPassword,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update user',
    });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = userIdSchema.parse(req.params);

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    await user.destroy();

    res.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to delete user',
    });
  }
};
