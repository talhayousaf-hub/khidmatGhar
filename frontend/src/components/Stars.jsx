import { theme } from "../data/data";
function Stars({ rating }) {
  return (
    <span style={{ color: theme.star, fontSize: 13 }}>
      {"★".repeat(Math.floor(rating))}
      {"☆".repeat(5 - Math.floor(rating))}
      <span style={{ color: theme.textLight, marginLeft: 4, fontSize: 12 }}>{rating}</span>
    </span>
  );
}
export default Stars;
