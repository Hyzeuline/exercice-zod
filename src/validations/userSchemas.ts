import { z } from "zod";

export const createUserSchema = z.object({
  body: z.object({
    username: z
      .string("le nom est obligatoire")
      .min(3, "le nom doit faire 3 de long minimum")
      .max(20, "le nom doit faire 20 de long maximum")
      .trim(),
    email: z.email("email obligatoire").toLowerCase(),
    password: z
      .string("mdp obligatoire")
      .min(8, "le mdp doit faire 8 de long minimum")
      .regex(
        /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "le mdp doit contenir une majuscule, une minuscule et un chiffre",
      ),
    age: z
      .number("L'âge est obligatoire")
      .int("L'âge doit être un entier")
      .min(18, "L'âge minimum est 18 ans")
      .max(100, "L'âge maximum est 100 ans"),
  }),
  role: z.enum(["admin", "user", "moderator"]),
  isActive: z.boolean().optional(),
});

export const updateUserSchema = z.object({
  params: z.object({ id: z.string().regex(/^[0-9a-fA-F]{24}$/) }),
  body: z.object({
    username: z.string().min(3).max(20).trim().optional(),
    email: z.string().toLowerCase().optional(),
    password: z
      .string()
      .min(8)
      .regex(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "le mot de passe est invalide")
      .optional(),
    age: z
      .number()
      .int("L'âge doit être un entier")
      .min(18, "L'âge minimum est 18 ans")
      .max(100, "L'âge maximum est 100 ans")
      .optional(),
  }),
  role: z.enum(["admin", "user", "moderator"]),
  isActive: z.boolean().optional(),
});

export const getUserSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "ID utilisateur invalide"),
  }),
});

export const getUsersQuerySchema = z.object({
  query: z.object({
    page: z
      .string()
      .transform(val => Number(val))
      .pipe(z.number().int().min(1).max(100))
      .optional()
      .default(1),
    limit: z
      .string()
      .transform(val => Number(val))
      .pipe(z.number().int().min(1).max(100))
      .optional()
      .default(10),
    role: z.enum(["admin", "user", "moderator"]).optional(),
    isActive: z
      .string()
      .transform(val => Boolean(val))
      .pipe(z.boolean())
      .optional(),
  }),
});

export type CreateUserBody = z.infer<typeof createUserSchema>["body"];
export type UpdateUserBody = z.infer<typeof updateUserSchema>["body"];
export type UsersQuery = z.infer<typeof getUsersQuerySchema>["query"];
