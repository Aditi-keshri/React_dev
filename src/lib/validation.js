import { z } from 'zod';

// Enforces the assignment's "strong password" requirement in one reusable rule.
const passwordRule = /^(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/;

export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required.').email('Enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

// Signup uses a stricter schema because it is the place where account quality is established.
export const signupSchema = z
  .object({
    name: z
      .string()
      .min(2, 'Name must be at least 2 characters.')
      .max(40, 'Name must stay under 40 characters.'),
    email: z.string().min(1, 'Email is required.').email('Enter a valid email address.'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters.')
      .regex(passwordRule, 'Use at least 8 characters with a number and special character.'),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const passwordChecklist = [
  'Minimum 8 characters',
  'At least 1 number',
  'At least 1 special character',
];
