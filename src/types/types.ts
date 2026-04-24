export type NodeType =
  | "start"
  | "task"
  | "approval"
  | "automated"
  | "end";

export type CustomField = {
  key: string;
  value: string;
};

export type NodeData = {
  label?: string;

  // Task node
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields?: CustomField[];

  // Approval node
  approverRole?: string;
  threshold?: number;

  // End node
  message?: string;
};