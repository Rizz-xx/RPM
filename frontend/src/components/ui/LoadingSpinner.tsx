"use client";
export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="w-12 h-12 rounded-full animate-spin" style={{ border: "4px solid rgba(255,255,255,0.2)", borderTopColor: "var(--brand)", borderRightColor: "var(--brand)" }} />
    </div>
  );
}
