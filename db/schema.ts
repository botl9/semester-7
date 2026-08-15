import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  username: text('username').unique().notNull(),
  pinHash: text('pin_hash').notNull(),
  isAdmin: integer('is_admin', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

export const sessions = sqliteTable('sessions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  expiresAt: integer('expires_at', { mode: 'timestamp' }).notNull(),
});

export const subjects = sqliteTable('subjects', {
  id: text('id').primaryKey(),
  code: text('code').notNull(),
  title: text('title').notNull(),
  credits: real('credits').notNull(),
  category: text('category').notNull(),
  sortOrder: integer('sort_order').notNull(),
});

export const cieMarks = sqliteTable('cie_marks', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  subjectId: text('subject_id').notNull().references(() => subjects.id),
  examNo: integer('exam_no').notNull(),
  marksObtained: real('marks_obtained').notNull(),
  maxMarks: real('max_marks').notNull().default(40),
  date: integer('date', { mode: 'timestamp' }).notNull(),
});

export const assignments = sqliteTable('assignments', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  subjectId: text('subject_id').notNull().references(() => subjects.id),
  assignmentNo: integer('assignment_no').notNull(),
  submitted: integer('submitted', { mode: 'boolean' }).notNull().default(false),
  marks: real('marks'),
  dueDate: integer('due_date', { mode: 'timestamp' }),
  submittedDate: integer('submitted_date', { mode: 'timestamp' }),
  submittedTo: text('submitted_to'),
  questionPdfUrl: text('question_pdf_url'),
  answerPdfUrl: text('answer_pdf_url'),
});

export const surpriseTests = sqliteTable('surprise_tests', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  subjectId: text('subject_id').notNull().references(() => subjects.id),
  testNo: text('test_no').notNull(),
  attended: integer('attended', { mode: 'boolean' }).notNull().default(false),
  marks: real('marks'),
  maxMarks: real('max_marks').default(10),
  date: integer('date', { mode: 'timestamp' }),
});

export const ytLinks = sqliteTable('yt_links', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  subjectId: text('subject_id').notNull().references(() => subjects.id),
  title: text('title').notNull(),
  url: text('url').notNull(),
  topic: text('topic'),
  tags: text('tags'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

export const resources = sqliteTable('resources', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  subjectId: text('subject_id').notNull().references(() => subjects.id),
  title: text('title').notNull(),
  type: text('type').notNull(),
  url: text('url').notNull(),
  description: text('description'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

export const events = sqliteTable('events', {
  id: text('id').primaryKey(),
  subjectId: text('subject_id').references(() => subjects.id),
  title: text('title').notNull(),
  date: integer('date', { mode: 'timestamp' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  createdBy: text('created_by').notNull().references(() => users.id),
});

export const notes = sqliteTable('notes', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  subjectId: text('subject_id').notNull().references(() => subjects.id),
  title: text('title'),
  content: text('content').notNull().default(''),
  createdAt: integer('created_at', { mode: 'timestamp' }),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});

export const labExperiments = sqliteTable('lab_experiments', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  subjectId: text('subject_id').notNull().references(() => subjects.id),
  experimentNo: integer('experiment_no').notNull(),
  learned: integer('learned', { mode: 'boolean' }).notNull().default(false),
  recordWritten: integer('record_written', { mode: 'boolean' }).notNull().default(false),
  observationWritten: integer('observation_written', { mode: 'boolean' }).notNull().default(false),
});

export const unitTopics = sqliteTable('unit_topics', {
  id: text('id').primaryKey(),
  subjectId: text('subject_id').notNull().references(() => subjects.id),
  unitNo: integer('unit_no').notNull(),
  title: text('title').notNull(),
});

export const pomodoroSessions = sqliteTable('pomodoro_sessions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  topic: text('topic'),
  durationMinutes: integer('duration_minutes').notNull(),
  actualSeconds: integer('actual_seconds').notNull(),
  source: text('source', { enum: ['focus', 'break'] }).notNull(),
  completedAt: integer('completed_at', { mode: 'timestamp' }).notNull(),
});
