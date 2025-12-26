function RecipeCard({ meal, onSelect }) {
  return (
    <div className="card" onClick={onSelect}>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
    </div>
  );
}

export default RecipeCard;