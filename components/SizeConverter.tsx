"use client";

import { useMemo, useState } from "react";

export type SizeTable = { id: string; label: string; systems: string[]; rows: string[][] };

export default function SizeConverter({ tables }: { tables: SizeTable[] }) {
  const [tableId, setTableId] = useState(tables[0].id);
  const table = tables.find((t) => t.id === tableId) || tables[0];
  const [system, setSystem] = useState(table.systems[0]);
  const col = Math.max(0, table.systems.indexOf(system));
  const [rowIdx, setRowIdx] = useState(2);
  const row = table.rows[Math.min(rowIdx, table.rows.length - 1)];

  const options = useMemo(() => table.rows.map((r, i) => ({ i, v: r[col] })), [table, col]);

  const pickTable = (id: string) => {
    const t = tables.find((x) => x.id === id) || tables[0];
    setTableId(t.id);
    setSystem(t.systems.includes(system) ? system : t.systems[0]);
    setRowIdx(Math.min(rowIdx, t.rows.length - 1));
  };

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 md:p-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="What are you converting?">
        {tables.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === table.id}
            onClick={() => pickTable(t.id)}
            className={`rounded-full px-4 py-2 text-[14px] font-medium ${t.id === table.id ? "bg-black text-white" : "border border-neutral-300 text-neutral-700 hover:border-black"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-neutral-500">I know my size in</span>
          <select value={system} onChange={(e) => setSystem(e.target.value)} className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3 py-3 text-[16px]">
            {table.systems.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-neutral-500">Size</span>
          <select value={Math.min(rowIdx, table.rows.length - 1)} onChange={(e) => setRowIdx(Number(e.target.value))} className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3 py-3 text-[16px]">
            {options.map((o) => <option key={o.i} value={o.i}>{system} {o.v}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-live="polite">
        {table.systems.map((s, i) => (
          <div key={s} className={`rounded-xl px-4 py-3 ${i === col ? "bg-[#FAF9F6] ring-1 ring-neutral-300" : "bg-[#FAF9F6]"}`}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-500">{s}</p>
            <p className="mt-1 font-serif text-[26px] leading-none">{row[i]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
