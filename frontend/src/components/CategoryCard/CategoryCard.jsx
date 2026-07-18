import "./CategoryCard.css";

function CategoryCard({ category }) {
  return (
    <div className="category-card">
      <h2>{category.name}</h2>
    </div>
  );
}

export default CategoryCard;