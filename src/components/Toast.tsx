type ToastProps = {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
};

export default function Toast({ message, type = "info", onClose }: ToastProps) {
  const bg =
    type === "success" ? "bg-green-600" : type === "error" ? "bg-red-600" : "bg-slate-800";

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className={`${bg} text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3`}>
        <span className="text-sm">{message}</span>
        <button
          onClick={onClose}
          className="text-white/90 hover:text-white text-sm underline"
          type="button"
        >
          Close
        </button>
      </div>
    </div>
  );
}
