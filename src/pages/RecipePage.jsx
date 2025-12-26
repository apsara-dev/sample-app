import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import IngredientList from "../components/IngredientList";
import StepList from "../components/StepList";

function RecipePage() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => setMeal(data.meals ? data.meals[0] : null));
  }, [id]);

  if (!meal) return <p>Loading...</p>;

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} style={{ margin: "20px 0" }}>
        ← Back
      </button>

      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} alt={meal.strMeal} width="400" />

      <IngredientList meal={meal} />
      <StepList instructions={meal.strInstructions} />
    </div>
  );
}

export default RecipePage;