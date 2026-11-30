import { pool } from "./index";

/**
 * Repairs the database at runtime.
 *
 * The app normally relies on `drizzle-kit push` having been run. If the database
 * is fresh, partially migrated, or missing columns, every page would otherwise
 * crash with `relation "..." does not exist`. This runs once per process and is
 * a no-op when the schema is already correct.
 *
 * Statements run one at a time so a single unexpected statement cannot prevent
 * the rest of the repair.
 */
const DDL = `
CREATE SEQUENCE IF NOT EXISTS workspace_id_seq AS integer START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE IF NOT EXISTS members_id_seq AS integer START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE IF NOT EXISTS projects_id_seq AS integer START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE IF NOT EXISTS statuses_id_seq AS integer START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE IF NOT EXISTS labels_id_seq AS integer START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE IF NOT EXISTS tasks_id_seq AS integer START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE IF NOT EXISTS subtasks_id_seq AS integer START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE IF NOT EXISTS comments_id_seq AS integer START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE IF NOT EXISTS activity_id_seq AS integer START WITH 1 INCREMENT BY 1;

CREATE TABLE IF NOT EXISTS workspace (
  id integer NOT NULL DEFAULT nextval('workspace_id_seq'),
  name text NOT NULL,
  industry text NOT NULL DEFAULT 'general',
  project_term text NOT NULL DEFAULT 'Project',
  project_term_plural text NOT NULL DEFAULT 'Projects',
  task_term text NOT NULL DEFAULT 'Task',
  task_term_plural text NOT NULL DEFAULT 'Tasks',
  owner_id integer,
  created_at timestamp without time zone NOT NULL DEFAULT now(),
  CONSTRAINT workspace_pkey PRIMARY KEY (id)
);
ALTER SEQUENCE workspace_id_seq OWNED BY workspace.id;

CREATE TABLE IF NOT EXISTS members (
  id integer NOT NULL DEFAULT nextval('members_id_seq'),
  name text NOT NULL,
  email text,
  title text,
  color text NOT NULL DEFAULT 'indigo',
  created_at timestamp without time zone NOT NULL DEFAULT now(),
  CONSTRAINT members_pkey PRIMARY KEY (id)
);
ALTER SEQUENCE members_id_seq OWNED BY members.id;

CREATE TABLE IF NOT EXISTS projects (
  id integer NOT NULL DEFAULT nextval('projects_id_seq'),
  name text NOT NULL,
  description text,
  color text NOT NULL DEFAULT 'indigo',
  icon text NOT NULL DEFAULT '📁',
  status text NOT NULL DEFAULT 'active',
  template text NOT NULL DEFAULT 'blank',
  start_date date,
  due_date date,
  owner_id integer REFERENCES members(id) ON DELETE SET NULL,
  created_at timestamp without time zone NOT NULL DEFAULT now(),
  updated_at timestamp without time zone NOT NULL DEFAULT now(),
  CONSTRAINT projects_pkey PRIMARY KEY (id)
);
ALTER SEQUENCE projects_id_seq OWNED BY projects.id;

CREATE TABLE IF NOT EXISTS statuses (
  id integer NOT NULL DEFAULT nextval('statuses_id_seq'),
  project_id integer NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name text NOT NULL,
  color text NOT NULL DEFAULT 'slate',
  category text NOT NULL DEFAULT 'active',
  "position" integer NOT NULL DEFAULT 0,
  CONSTRAINT statuses_pkey PRIMARY KEY (id)
);
ALTER SEQUENCE statuses_id_seq OWNED BY statuses.id;

CREATE TABLE IF NOT EXISTS labels (
  id integer NOT NULL DEFAULT nextval('labels_id_seq'),
  project_id integer NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name text NOT NULL,
  color text NOT NULL DEFAULT 'blue',
  CONSTRAINT labels_pkey PRIMARY KEY (id)
);
ALTER SEQUENCE labels_id_seq OWNED BY labels.id;

CREATE TABLE IF NOT EXISTS tasks (
  id integer NOT NULL DEFAULT nextval('tasks_id_seq'),
  project_id integer NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  status_id integer NOT NULL REFERENCES statuses(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  priority text NOT NULL DEFAULT 'medium',
  assignee_id integer REFERENCES members(id) ON DELETE SET NULL,
  start_date date,
  due_date date,
  "position" integer NOT NULL DEFAULT 0,
  created_at timestamp without time zone NOT NULL DEFAULT now(),
  updated_at timestamp without time zone NOT NULL DEFAULT now(),
  completed_at timestamp without time zone,
  CONSTRAINT tasks_pkey PRIMARY KEY (id)
);
ALTER SEQUENCE tasks_id_seq OWNED BY tasks.id;

CREATE TABLE IF NOT EXISTS task_labels (
  task_id integer NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  label_id integer NOT NULL REFERENCES labels(id) ON DELETE CASCADE,
  CONSTRAINT task_labels_pkey PRIMARY KEY (task_id, label_id)
);

CREATE TABLE IF NOT EXISTS subtasks (
  id integer NOT NULL DEFAULT nextval('subtasks_id_seq'),
  task_id integer NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  title text NOT NULL,
  done boolean NOT NULL DEFAULT false,
  "position" integer NOT NULL DEFAULT 0,
  CONSTRAINT subtasks_pkey PRIMARY KEY (id)
);
ALTER SEQUENCE subtasks_id_seq OWNED BY subtasks.id;

CREATE TABLE IF NOT EXISTS comments (
  id integer NOT NULL DEFAULT nextval('comments_id_seq'),
  task_id integer NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  author_id integer REFERENCES members(id) ON DELETE SET NULL,
  body text NOT NULL,
  created_at timestamp without time zone NOT NULL DEFAULT now(),
  CONSTRAINT comments_pkey PRIMARY KEY (id)
);
ALTER SEQUENCE comments_id_seq OWNED BY comments.id;

CREATE TABLE IF NOT EXISTS activity (
  id integer NOT NULL DEFAULT nextval('activity_id_seq'),
  project_id integer NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  task_id integer REFERENCES tasks(id) ON DELETE CASCADE,
  actor_id integer REFERENCES members(id) ON DELETE SET NULL,
  message text NOT NULL,
  created_at timestamp without time zone NOT NULL DEFAULT now(),
  CONSTRAINT activity_pkey PRIMARY KEY (id)
);
ALTER SEQUENCE activity_id_seq OWNED BY activity.id;

ALTER TABLE workspace ALTER COLUMN id SET DEFAULT nextval('workspace_id_seq');
ALTER TABLE workspace ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE workspace ADD COLUMN IF NOT EXISTS industry text DEFAULT 'general';
ALTER TABLE workspace ADD COLUMN IF NOT EXISTS project_term text DEFAULT 'Project';
ALTER TABLE workspace ADD COLUMN IF NOT EXISTS project_term_plural text DEFAULT 'Projects';
ALTER TABLE workspace ADD COLUMN IF NOT EXISTS task_term text DEFAULT 'Task';
ALTER TABLE workspace ADD COLUMN IF NOT EXISTS task_term_plural text DEFAULT 'Tasks';
ALTER TABLE workspace ADD COLUMN IF NOT EXISTS owner_id integer;
ALTER TABLE workspace ADD COLUMN IF NOT EXISTS created_at timestamp without time zone DEFAULT now();

ALTER TABLE members ALTER COLUMN id SET DEFAULT nextval('members_id_seq');
ALTER TABLE members ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE members ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE members ADD COLUMN IF NOT EXISTS title text;
ALTER TABLE members ADD COLUMN IF NOT EXISTS color text DEFAULT 'indigo';
ALTER TABLE members ADD COLUMN IF NOT EXISTS created_at timestamp without time zone DEFAULT now();

ALTER TABLE projects ALTER COLUMN id SET DEFAULT nextval('projects_id_seq');
ALTER TABLE projects ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS description text;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS color text DEFAULT 'indigo';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS icon text DEFAULT '📁';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS status text DEFAULT 'active';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS template text DEFAULT 'blank';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS start_date date;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS due_date date;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS owner_id integer;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS created_at timestamp without time zone DEFAULT now();
ALTER TABLE projects ADD COLUMN IF NOT EXISTS updated_at timestamp without time zone DEFAULT now();

ALTER TABLE statuses ALTER COLUMN id SET DEFAULT nextval('statuses_id_seq');
ALTER TABLE statuses ADD COLUMN IF NOT EXISTS project_id integer;
ALTER TABLE statuses ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE statuses ADD COLUMN IF NOT EXISTS color text DEFAULT 'slate';
ALTER TABLE statuses ADD COLUMN IF NOT EXISTS category text DEFAULT 'active';
ALTER TABLE statuses ADD COLUMN IF NOT EXISTS "position" integer DEFAULT 0;

ALTER TABLE labels ALTER COLUMN id SET DEFAULT nextval('labels_id_seq');
ALTER TABLE labels ADD COLUMN IF NOT EXISTS project_id integer;
ALTER TABLE labels ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE labels ADD COLUMN IF NOT EXISTS color text DEFAULT 'blue';

ALTER TABLE tasks ALTER COLUMN id SET DEFAULT nextval('tasks_id_seq');
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS project_id integer;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS status_id integer;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS title text;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS description text;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS priority text DEFAULT 'medium';
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS assignee_id integer;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS start_date date;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS due_date date;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS "position" integer DEFAULT 0;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS created_at timestamp without time zone DEFAULT now();
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS updated_at timestamp without time zone DEFAULT now();
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS completed_at timestamp without time zone;

ALTER TABLE task_labels ADD COLUMN IF NOT EXISTS task_id integer;
ALTER TABLE task_labels ADD COLUMN IF NOT EXISTS label_id integer;

ALTER TABLE subtasks ALTER COLUMN id SET DEFAULT nextval('subtasks_id_seq');
ALTER TABLE subtasks ADD COLUMN IF NOT EXISTS task_id integer;
ALTER TABLE subtasks ADD COLUMN IF NOT EXISTS title text;
ALTER TABLE subtasks ADD COLUMN IF NOT EXISTS done boolean DEFAULT false;
ALTER TABLE subtasks ADD COLUMN IF NOT EXISTS "position" integer DEFAULT 0;

ALTER TABLE comments ALTER COLUMN id SET DEFAULT nextval('comments_id_seq');
ALTER TABLE comments ADD COLUMN IF NOT EXISTS task_id integer;
ALTER TABLE comments ADD COLUMN IF NOT EXISTS author_id integer;
ALTER TABLE comments ADD COLUMN IF NOT EXISTS body text;
ALTER TABLE comments ADD COLUMN IF NOT EXISTS created_at timestamp without time zone DEFAULT now();

ALTER TABLE activity ALTER COLUMN id SET DEFAULT nextval('activity_id_seq');
ALTER TABLE activity ADD COLUMN IF NOT EXISTS project_id integer;
ALTER TABLE activity ADD COLUMN IF NOT EXISTS task_id integer;
ALTER TABLE activity ADD COLUMN IF NOT EXISTS actor_id integer;
ALTER TABLE activity ADD COLUMN IF NOT EXISTS message text;
ALTER TABLE activity ADD COLUMN IF NOT EXISTS created_at timestamp without time zone DEFAULT now();

CREATE INDEX IF NOT EXISTS statuses_project_idx ON statuses (project_id);
CREATE INDEX IF NOT EXISTS labels_project_idx ON labels (project_id);
CREATE INDEX IF NOT EXISTS tasks_project_idx ON tasks (project_id);
CREATE INDEX IF NOT EXISTS tasks_status_idx ON tasks (status_id);
CREATE INDEX IF NOT EXISTS tasks_assignee_idx ON tasks (assignee_id);
CREATE INDEX IF NOT EXISTS subtasks_task_idx ON subtasks (task_id);
CREATE INDEX IF NOT EXISTS comments_task_idx ON comments (task_id);
CREATE INDEX IF NOT EXISTS activity_project_idx ON activity (project_id);
CREATE INDEX IF NOT EXISTS activity_task_idx ON activity (task_id);
`;

const STATEMENTS = DDL.split(";")
  .map((s) => s.trim())
  .filter(Boolean);

type G = typeof globalThis & { __pmSchemaReady?: Promise<void> };
const g = globalThis as G;

export function ensureSchema(): Promise<void> {
  if (!g.__pmSchemaReady) {
    g.__pmSchemaReady = (async () => {
      const failures: string[] = [];
      for (const stmt of STATEMENTS) {
        try {
          await pool.query(stmt);
        } catch (err) {
          failures.push(`${stmt.split("\n")[0].slice(0, 70)} — ${(err as Error).message}`);
        }
      }
      if (failures.length) {
        console.warn(`[db] schema repair incomplete (${failures.length}):\n${failures.join("\n")}`);
      }
    })().catch((err: unknown) => {
      // Never cache a failure: the database may simply not be ready yet.
      g.__pmSchemaReady = undefined;
      console.error("[db] could not ensure schema:", err);
    });
  }
  return g.__pmSchemaReady;
}
