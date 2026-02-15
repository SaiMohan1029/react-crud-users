import { useEffect, useMemo, useState } from "react";
import type { User, UserInput } from "../types/user";
import { createUser, deleteUser, fetchUsers, updateUser } from "../services/usersApi";

type Status = "idle" | "loading" | "error";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setStatus("loading");
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(data);
      setStatus("idle");
    } catch (e: any) {
      setStatus("error");
      setError(e?.message || "Failed to fetch users");
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const actions = useMemo(() => {
    return {
      refresh: load,

      async add(payload: UserInput) {
        setError(null);
        const created = await createUser(payload);
        setUsers((prev) => [created, ...prev]);
        return created;
      },

      async edit(id: string, payload: UserInput) {
        setError(null);
        const updated = await updateUser(id, payload);
        setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
        return updated;
      },

      async remove(id: string) {
        setError(null);
        await deleteUser(id);
        setUsers((prev) => prev.filter((u) => u.id !== id));
      }
    };
  }, []);

  return { users, status, error, actions };
}
