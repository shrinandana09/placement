import type { ReactNode } from "react";

const StatsCard = ({ title, value, children }: { title: string; value: string | number; children?: ReactNode }) => {
  return (
    <div className="card" style={{ minWidth: 180 }}>
      <h4 style={{ marginBottom: 8 }}>{title}</h4>
      <div style={{ fontSize: 28, fontWeight: 700 }}>{value}</div>
      {children}
    </div>
  );
};

export default StatsCard;
