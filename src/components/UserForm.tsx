import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userFields, userZodSchema, type UserFormValues } from "../config/userSchema";
import type { User } from "../types/user";

type Props = {
  mode: "create" | "edit";
  initialUser?: User | null;
  onSubmit: (values: UserFormValues) => Promise<void>;
  onCancelEdit?: () => void;
  busy?: boolean;
};

export default function UserForm({ mode, initialUser, onSubmit, onCancelEdit, busy }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset
  } = useForm<UserFormValues>({
    resolver: zodResolver(userZodSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: ""
    }
  });

  useEffect(() => {
    if (mode === "edit" && initialUser) {
      reset({
        firstName: initialUser.firstName,
        lastName: initialUser.lastName,
        phone: initialUser.phone,
        email: initialUser.email
      });
    }
    if (mode === "create") {
      reset({ firstName: "", lastName: "", phone: "", email: "" });
    }
  }, [mode, initialUser, reset]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {mode === "create" ? "Create User" : "Edit User"}
          </h2>
          <p className="text-sm text-slate-600">
            Form fields render from schema. Add fields with minimal code changes.
          </p>
        </div>

        {mode === "edit" && onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 hover:bg-slate-50"
            disabled={busy}
          >
            Cancel
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit(async (values) => {
          await onSubmit(values);
          if (mode === "create") reset({ firstName: "", lastName: "", phone: "", email: "" });
        })}
        className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {userFields.map((field) => {
          const err = errors[field.name as keyof UserFormValues];
          return (
            <div key={field.name} className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-800">{field.label}</label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                className={`px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-200 ${
                  err ? "border-red-500" : "border-slate-300"
                }`}
                {...register(field.name as keyof UserFormValues)}
                disabled={busy}
              />
              {err && <span className="text-xs text-red-600">{String(err.message)}</span>}
            </div>
          );
        })}

        <div className="md:col-span-2 flex items-center gap-3 mt-2">
          <button
            type="submit"
            disabled={busy || (mode === "edit" && !isDirty)}
            className="px-4 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {busy ? "Please wait..." : mode === "create" ? "Create" : "Update"}
          </button>

          <span className="text-xs text-slate-500">
            {mode === "edit" ? "Update enabled only after changes." : "Creates a new user record."}
          </span>
        </div>
      </form>
    </div>
  );
}
