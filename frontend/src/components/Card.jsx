import { theme } from "../data/data";
function Card({ children, style = {}, onClick }) {
  return (
    <div onClick={onClick} style={{ background: theme.card, border: "1px solid " + theme.border, borderRadius: 16, padding: 20, cursor: onClick ? "pointer" : "default", boxShadow: "0 1px 4px rgba(30,58,138,0.06)", ...style }}
      onMouseEnter={e => { if (onClick) e.currentTarget.style.boxShadow = "0 4px 16px rgba(29,78,216,0.12)"; }}
      onMouseLeave={e => { if (onClick) e.currentTarget.style.boxShadow = "0 1px 4px rgba(30,58,138,0.06)"; }}>
      {children}
    </div>
  );
}
export default Card;
