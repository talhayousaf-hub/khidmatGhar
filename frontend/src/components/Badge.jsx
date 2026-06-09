import { theme } from "../data/data";
function Badge({ children, color = theme.primary }) {
  return (
    <span style={{ background: color + "18", color: color, border: "1px solid " + color + "33", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600 }}>
      {children}
    </span>
  );
}
export default Badge;
