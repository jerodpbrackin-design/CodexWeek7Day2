const SUPABASE_URL = "https://obuucjmrkcgkatjcphhi.supabase.co";

const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9idXVjam1ya2Nna2F0amNwaGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3OTEyMDgsImV4cCI6MjA4MDM2NzIwOH0.knAxRAZEsuv05XfRqDPJrQQ1Or1iO4-FU0jTRJ3hoeo";

async function fetchPokemon() {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/pokemon?select=*`, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  });

  const data = await response.json();
  renderPokemon(data);
}

function renderPokemon(pokemonList) {
  const container = document.getElementById("pokemon-cards");
  container.innerHTML = "";

  pokemonList.forEach((pokemon) => {
    const card = document.createElement("div");
    card.className = "col-md-4 mb-4";
    card.innerHTML = `
      <div class="card h-100">
        <img src="${pokemon.image_url}" class="card-img-top" alt="${pokemon.name}">
        <div class="card-body">
          <h5 class="card-title text-center">${pokemon.name}</h5>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

fetchPokemon();
