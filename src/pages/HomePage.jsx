import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (search.trim() === "") {
      setMeals([]);
      return;
    }

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
      .then((res) => res.json())
      .then((data) => setMeals(data.meals || []));
  }, [search]);

  return (
    <div className="container">
      <header>
        <h1>🍽 Discover Delicious Recipes</h1>
        <p>Search and cook your favorite meals in minutes!</p>
      </header>

      <SearchBar value={search} onChange={setSearch} />

      <div className="grid">
        {meals.map((meal) => (
          <RecipeCard
            key={meal.idMeal}
            meal={meal}
            onSelect={() => navigate(`/recipe/${meal.idMeal}`)}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;