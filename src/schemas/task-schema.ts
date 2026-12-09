import { z } from "zod"

export const createTaskSchema = z.object({
    title: z.string().min(3).max(100),
    description: z.string().min(3).max(500)
})

export const createStatusSchema = z.object({
    status: z.enum(["todo", "in_progress", "done"])
})