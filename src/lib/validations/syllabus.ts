import { z } from "zod";

export const TopicSchema = z.object({
  title: z.string().min(2, "Title is too short").max(100),
  description: z.string().min(10, "Description needs more detail").max(500),
  difficulty: z.number().min(1).max(5),
});

export const SyllabusResponseSchema = z.object({
  subjects: z.array(TopicSchema),
});

export type SyllabusData = z.infer<typeof SyllabusResponseSchema>;
