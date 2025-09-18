import { z } from 'zod';

export const addStudentToGroupSchema = z.object({
  student_id: z.number().int().positive('Student ID must be a positive integer'),
  group_id: z.number().int().positive('Group ID must be a positive integer')
});

export const removeStudentFromGroupSchema = z.object({
  student_id: z.number().int().positive('Student ID must be a positive integer'),
  group_id: z.number().int().positive('Group ID must be a positive integer')
});
