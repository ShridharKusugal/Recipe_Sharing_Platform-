import { z } from 'zod';

export const commentSchema = z.object({
  body: z.object({
    content: z.string().min(1, 'Comment cannot be empty').max(1000, 'Comment cannot exceed 1000 characters'),
  }),
});

export const newsletterSchema = z.object({
  body: z.object({
    email: z.string().email('Please enter a valid email address'),
  }),
});
