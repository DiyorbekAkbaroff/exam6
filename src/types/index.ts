export type UserRole = 1 | 2;

export interface UserAttributes {
  id?: number;
  first_name: string;
  last_name: string;
  password: string;
  contact: string;
  roles: UserRole;
}

export interface TeacherAttributes {
  id?: number;
  user_id: number;
}

export interface StudentAttributes {
  id?: number;
  user_id: number;
}

export interface GroupAttributes {
  id?: number;
  group_name: string;
  teacher_id: number;
}

export interface GroupStudentAttributes {
  student_id: number;
  group_id: number;
}

export interface CreateUserRequest {
  first_name: string;
  last_name: string;
  password: string;
  contact: string;
  roles: UserRole;
}

export interface UpdateUserRequest {
  first_name?: string;
  last_name?: string;
  password?: string;
  contact?: string;
}

export interface CreateGroupRequest {
  group_name: string;
  teacher_id: number;
}

export interface UpdateGroupRequest {
  group_name?: string;
  teacher_id?: number;
}

export interface AddStudentToGroupRequest {
  student_id: number;
  group_id: number;
}

export interface RemoveStudentFromGroupRequest {
  student_id: number;
  group_id: number;
}
