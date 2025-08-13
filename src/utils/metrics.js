export function totals(rows) {
  const totalCalls = rows.reduce((s, r) => s + Number(r.qtCalls || 0), 0);
  const uniqueNumbers = new Set(rows.map(r => r.phone)).size;
  const reasons = rows.reduce((map, r) => {
    const key = (r.reason || "Unspecified").trim();
    map[key] = (map[key] || 0) + Number(r.qtCalls || 0);
    return map;
  }, {});
  return { totalCalls, uniqueNumbers, reasons };
}

export function filterRows(rows, { q = "", reason = "All" }) {
  const ql = q.trim().toLowerCase();
  return rows.filter(r => {
    const matchesText =
      !ql ||
      r.phone.toLowerCase().includes(ql) ||
      (r.itinerary || "").toLowerCase().includes(ql) ||
      (r.reason || "").toLowerCase().includes(ql);
    const matchesReason = reason === "All" || (r.reason || "Unspecified") === reason;
    return matchesText && matchesReason;
  });
}
