import { api } from "./api";
import type { User, UserInput } from "../types/user";

const USERS_PATH = "/users";

export async function fetchUsers(): Promise<User[]> {
  const res = await api.get<User[]>(USERS_PATH);
  return res.data;
}

export async function createUser(payload: UserInput): Promise<User> {
  const newUser: User = { id: crypto.randomUUID(), ...payload };
  const res = await api.post<User>(USERS_PATH, newUser);
  return res.data;
}

export async function updateUser(id: string, payload: UserInput): Promise<User> {
  const res = await api.put<User>(`${USERS_PATH}/${id}`, { id, ...payload });
  return res.data;
}

export async function deleteUser(id: string): Promise<void> {
  await api.delete(`${USERS_PATH}/${id}`);
}
