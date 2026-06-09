import { theme } from "../data/data";
function Btn({ children, variant = "primary", onClick, style = {} }) {
  const styles = {
    primary: { background: theme.primary, color: "#fff", border: "none" },
    outline: { background: "transparent", color: theme.primary, border: "1.5px solid " + theme.primary },
    ghost: { background: theme.border, color: theme.text, border: "1px solid " + theme.borderMid },
  };
  return (
    <button onClick={onClick} style={{ ...styles[variant], borderRadius: 10, padding: "10px 20px", fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.2s", ...style }}
      onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
      onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
      {children}
    </button>
  );
}
export default Btn;
