import { ReactNode } from "react";

export function Modal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/60 px-6" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="w-full max-w-lg rounded-[8px] bg-white p-6 shadow-premium dark:bg-slate-900">
        <h2 id="modal-title" className="text-xl font-bold text-ink dark:text-white">{title}</h2>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}
