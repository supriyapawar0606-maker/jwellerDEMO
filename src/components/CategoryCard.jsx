import { Link } from "react-router-dom";
import "./CategoryCard.css";

export default function CategoryCard({ category }) {
  return (
    <div className="category-card">
      <img src={category.image} alt={category.name} loading="lazy" />
      <div className="category-card__overlay">
        <h3>{category.name}</h3>
        <p className="mr">{category.nameMr}</p>
        <Link to={`/collections/${category.id}`} className="btn btn-outline btn-sm">
          EXPLORE COLLECTION
        </Link>
      </div>
    </div>
  );
}
