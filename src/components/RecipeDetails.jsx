import IngredientList from "./IngredientList";
import StepList from "./StepList";

function RecipeDetails({ meal }) {
  if (!meal) return <p>Select a recipe to view details</p>;

  return (
    <div>
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} width="250" />

      <IngredientList meal={meal} />
      <StepList instructions={meal.strInstructions} />
    </div>
  );
}

export default RecipeDetails;