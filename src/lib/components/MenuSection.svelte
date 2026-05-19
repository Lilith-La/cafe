<script>
  const drinks = [
    {
      name: "Lunar Latte",
      price: "$8",
      description: "Creamy lavender latte with moon milk.",
      tag: "Popular",
    },
    {
      name: "Nebula Matcha",
      price: "$9",
      description: "Japanese matcha with vanilla cold foam.",
      tag: "New",
    },
    {
      name: "Eclipse Espresso",
      price: "$6",
      description: "Dark roast espresso with smoky notes.",
      tag: "Strong",
    },
    {
      name: "Saturn Affogato",
      price: "$10",
      description: "Vanilla ice cream drowned in espresso.",
      tag: "Dessert",
    },
  ];
</script>

<section id="menu" class="menu">
  <div class="top">
    <p class="label">Menu</p>

    <h2>Crafted for late-night souls</h2>
  </div>

  <div class="cards">
    {#each drinks as drink}
      <div class="card">
        <div class="tag">
          {drink.tag}
        </div>

        <h3>{drink.name}</h3>

        <p>
          {drink.description}
        </p>

        <div class="bottom">
          <span>{drink.price}</span>

          <button> Order </button>
        </div>
      </div>
    {/each}
  </div>
</section>

<style>
  .menu {
    padding: 8rem 8% 10rem;
    position: relative;
  }

  .top {
    margin-bottom: 4rem;
  }

  .label {
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.25em;
    margin-bottom: 1rem;
  }

  h2 {
    font-size: clamp(2.5rem, 6vw, 5rem);
    line-height: 1.05;
    margin: 0;
    max-width: 600px;
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 2rem;
  }

  .card {
    position: relative;
    padding: 2rem;
    border-radius: 2rem;
    background: var(--glass);
    border: 1px solid var(--border);
    backdrop-filter: blur(20px);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition:
      transform 0.35s ease,
      border 0.35s ease,
      box-shadow 0.35s ease;
  }

  .card:hover {
    transform: translateY(-10px) scale(1.02);
    border: 1px solid rgba(203, 166, 247, 0.4);
    box-shadow: 0 0 40px rgba(203, 166, 247, 0.12);
  }

  .tag {
    display: inline-block;
    padding: 0.4rem 0.8rem;
    border-radius: 999px;
    background: rgba(203, 166, 247, 0.12);
    color: var(--accent);
    font-size: 0.8rem;
    margin-bottom: 2rem;
  }

  h3 {
    margin: 0;
    font-size: 1.8rem;
  }

  p {
    margin-top: 1rem;
    color: var(--muted);
    line-height: 1.7;
  }

  .bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
    padding-top: 2rem;
  }

  span {
    font-size: 1.3rem;
    font-weight: 700;
  }

  button {
    border: none;
    background: rgba(255, 255, 255, 0.08);
    color: white;
    padding: 0.8rem 1.1rem;
    border-radius: 999px;
    cursor: pointer;
    transition:
      background 0.25s ease,
      transform 0.25s ease;
  }

  button:hover {
    background: rgba(203, 166, 247, 0.2);
    transform: scale(1.05);
  }
</style>
