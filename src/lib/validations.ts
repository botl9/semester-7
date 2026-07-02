import { z } from "zod";

export const cieMarksSchema = z.object({
  subjectId: z.string().min(1, "Subject is required"),
  examNo: z.number().int().refine(n => n === 1 || n === 2, { message: "Exam must be CIE 1 or CIE 2" }),
  marksObtained: z.number().finite().min(0, "Marks cannot be negative").max(20, "Marks cannot exceed 20"),
  maxMarks: z.number().finite().min(1, "Max marks must be at least 1").max(40, "Max marks cannot exceed 40"),
  date: z.string().min(1, "Date is required").refine(s => !isNaN(Date.parse(s)), { message: "Invalid date" }),
});

export const assignmentSchema = z.object({
  subjectId: z.string().min(1, "Subject is required"),
  assignmentNo: z.number().int().min(1).max(3, "Assignment must be 1, 2, or 3"),
  submitted: z.boolean(),
  marks: z.number().finite().min(0, "Marks cannot be negative").max(10, "Marks cannot exceed 10").nullable().optional(),
  dueDate: z.string().refine(s => !s || !isNaN(Date.parse(s)), { message: "Invalid due date" }).nullable().optional(),
  submittedDate: z.string().refine(s => !s || !isNaN(Date.parse(s)), { message: "Invalid submitted date" }).nullable().optional(),
  submittedTo: z.string().nullable().optional(),
  questionPdfUrl: z.string().nullable().optional(),
  answerPdfUrl: z.string().nullable().optional(),
});

export const assignmentEditSchema = z.object({
  subjectId: z.string().min(1, "Subject is required"),
  assignmentNo: z.number().int().min(1).max(3),
  field: z.enum(["marks", "dueDate", "submittedDate", "submitted", "submittedTo", "questionPdfUrl", "answerPdfUrl"]),
  value: z.any(),
});

export const surpriseTestSchema = z.object({
  subjectId: z.string().min(1, "Subject is required"),
  testNo: z.string().refine(s => ["1", "2", "3"].includes(s), { message: "Test must be 1, 2, or 3" }),
  attended: z.boolean(),
  marks: z.number().finite().min(0, "Marks cannot be negative").max(10, "Marks cannot exceed 10").nullable().optional(),
  maxMarks: z.number().finite().min(1, "Max marks must be at least 1").max(10, "Max marks cannot exceed 10"),
  date: z.string().refine(s => !s || !isNaN(Date.parse(s)), { message: "Invalid date" }).nullable().optional(),
});

export const eventSchema = z.object({
  subjectId: z.string().min(1, "Subject is required"),
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  date: z.string().min(1, "Date is required").refine(s => !isNaN(Date.parse(s)), { message: "Invalid date" }),
});
