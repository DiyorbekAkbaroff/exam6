import { z } from 'zod';

export const createGroupSchema = z.object({
  group_name: z.string().min(1, 'Group name is required'),
  teacher_id: z.number().int().positive('Teacher ID must be a positive integer')
});

export const updateGroupSchema = z.object({
  group_name: z.string().min(1, 'Group name is required').optional(),
  teacher_id: z.number().int().positive('Teacher ID must be a positive integer').optional()
});

export const groupIdSchema = z.object({
  id: z.string().transform((val) => {
    const num = parseInt(val);
    if (isNaN(num)) throw new Error('Invalid group ID');
    return num;
  })
});
