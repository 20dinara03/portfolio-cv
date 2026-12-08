type ComparisonRow = {
  label: string;
  values: Record<string, string | number>;
};

export function ComparisonChart({ rows }: { rows: ComparisonRow[] }) {
  const columns = Array.from(
    new Set(rows.flatMap((row) => Object.keys(row.values))),
  );

  const toNumber = (value: string | number | undefined) => {
    if (typeof value === "number") return value;
    if (typeof value !== "string") return null;
    const cleaned = value.replace("%", "").trim();
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : null;
  };

  // Prefer a numeric / percentage column for the bar visualization.
  const numericColumn =
    columns.find((column) =>
      rows.every((row) => toNumber(row.values[column]) != null),
    ) ?? null;

  const max =
    numericColumn == null
      ? 0
      : Math.max(
          ...rows.map((row) => toNumber(row.values[numericColumn]) ?? 0),
          1,
        );

  return (
    <div className="space-y-5">
      {numericColumn && (
        <div className="space-y-3" aria-label={`${numericColumn} chart`}>
          {rows.map((row) => {
            const raw = row.values[numericColumn];
            const value = toNumber(raw) ?? 0;
            const width = `${Math.max(8, (value / max) * 100)}%`;
            return (
              <div key={row.label}>
                <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-foreground">{row.label}</span>
                  <span className="font-mono text-muted">{String(raw)}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-surface-elevated">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width }}
                  />
                </div>
              </div>
            );
          })}
          <p className="text-xs text-muted">Chart metric: {numericColumn}</p>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-surface-elevated text-muted">
            <tr>
              <th className="px-3 py-2 font-medium">Variant</th>
              {columns.map((column) => (
                <th key={column} className="px-3 py-2 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-border">
                <td className="px-3 py-2 text-foreground">{row.label}</td>
                {columns.map((column) => (
                  <td key={column} className="px-3 py-2 text-muted-foreground">
                    {row.values[column] ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
