import type { User } from "../types/user";
import { userFields } from "../config/userSchema";

type Props = {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  busyId?: string | null;
};

export default function UsersTable({ users, onEdit, onDelete, busyId }: Props) {
  const tableFields = userFields.filter((f) => f.showInTable);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Users</h2>
          <p className="text-sm text-slate-600">List, edit, or delete users from API.</p>
        </div>
        <div className="text-sm text-slate-600">
          Total: <span className="font-semibold text-slate-900">{users.length}</span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-slate-600 border-b">
              {tableFields.map((f) => (
                <th key={f.name} className="py-2 pr-4">
                  {f.tableLabel ?? f.label}
                </th>
              ))}
              <th className="py-2 pr-2 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td className="py-6 text-slate-500" colSpan={tableFields.length + 1}>
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} className="border-b last:border-b-0">
                  {tableFields.map((f) => (
                    <td key={f.name} className="py-2 pr-4">
                      {String((u as any)[f.name] ?? "")}
                    </td>
                  ))}

                  <td className="py-2 pr-2">
                    <div className="flex justify-end gap-2">
                      <button
                        className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50"
                        onClick={() => onEdit(u)}
                        type="button"
                        disabled={busyId === u.id}
                      >
                        Edit
                      </button>
                      <button
                        className="px-3 py-1.5 rounded-lg border border-red-300 text-red-700 hover:bg-red-50"
                        onClick={() => onDelete(u)}
                        type="button"
                        disabled={busyId === u.id}
                      >
                        {busyId === u.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
