export interface User {
  _id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  _id: string;
  name: string;
  permissions: string[];
  description: string;
}

export interface Content {
  _id: string;
  title: string;
  slug: string;
  body: string;
  author: Pick<User, "_id" | "name" | "email">;
  status: "draft" | "published";
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  _id: string;
  user: Pick<User, "_id" | "name" | "email">;
  action: string;
  resource: string;
  resourceId?: string;
  details?: string;
  ip?: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string>;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface AnalyticsOverview {
  totalUsers: number;
  activeUsers: number;
  totalContent: number;
  publishedContent: number;
  recentLogins: number;
}
