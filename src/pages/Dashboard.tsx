import { useState } from "react";
import UserForm from "../components/UserForm";
import UsersTable from "../components/UsersTable";
import Toast from "../components/Toast";
import { useUsers } from "../hooks/useUsers";
import type { User } from "../types/user";
import type { UserFormValues } from "../config/userSchema";

export default function Dashboard() {
  const { users, status, error, actions } = useUsers();
  const [editing, setEditing] = useState<User | null>(null);
  const [busy, setBusy] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(
    null
  );

  const closeToast = () => setToast(null);

  const handleCreate = async (values: UserFormValues) => {
    setBusy(true);
    try {
      await actions.add(values);
      setToast({ msg: "User created successfully.", type: "success" });
    } catch (e: any) {
      setToast({ msg: e?.message || "Create failed.", type: "error" });
    } finally {
      setBusy(false);
    }
  };

  const handleUpdate = async (values: UserFormValues) => {
    if (!editing) return;
    setBusy(true);
    try {
      await actions.edit(editing.id, values);
      setEditing(null);
      setToast({ msg: "User updated successfully.", type: "success" });
    } catch (e: any) {
      setToast({ msg: e?.message || "Update failed.", type: "error" });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (user: User) => {
    const ok = confirm(`Delete ${user.firstName} ${user.lastName}?`);
    if (!ok) return;

    setBusyId(user.id);
    try {
      await actions.remove(user.id);
      if (editing?.id === user.id) setEditing(null);
      setToast({ msg: "User deleted.", type: "success" });
    } catch (e: any) {
      setToast({ msg: e?.message || "Delete failed.", type: "error" });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">React CRUD Users</h1>
            <p className="text-sm text-slate-600">
              Schema-driven form + validation + API integration
            </p>
          </div>
          <button
            onClick={() => actions.refresh()}
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 hover:bg-slate-50"
            type="button"
          >
            Refresh
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {status === "loading" && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 text-sm text-slate-600">
              Loading users...
            </div>
          )}
          {error && (
            <div className="bg-white border border-red-200 rounded-xl p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <UserForm
            mode={editing ? "edit" : "create"}
            initialUser={editing}
            onSubmit={editing ? handleUpdate : handleCreate}
            onCancelEdit={() => setEditing(null)}
            busy={busy}
          />

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">How to add new fields</h3>
            <ol className="list-decimal ml-5 mt-2 text-sm text-slate-700 space-y-1">
              <li>
                Edit{" "}
                <code className="bg-slate-100 px-1 rounded">src/config/userSchema.ts</code>
              </li>
              <li>
                Add a field in{" "}
                <code className="bg-slate-100 px-1 rounded">userFields</code>
              </li>
              <li>
                Add validation in{" "}
                <code className="bg-slate-100 px-1 rounded">userZodSchema</code>
              </li>
              <li>
                (Optional) update{" "}
                <code className="bg-slate-100 px-1 rounded">src/types/user.ts</code>
              </li>
            </ol>
          </div>
        </div>

        <div>
          <UsersTable users={users} busyId={busyId} onEdit={setEditing} onDelete={handleDelete} />
        </div>
      </main>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={closeToast} />}
    </div>
  );
}
