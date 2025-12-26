import React, { useState } from "react";

function Favourites({ recipe }) {
  const [favourite, setFavourite] = useState(false);

  return (
    <button onClick={() => setFavourite(!favourite)}>
      {favourite ? "Remove Favourite" : "Add Favourite"}
    </button>
  );
}

export default Favourites;