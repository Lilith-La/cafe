<script>
  let openedItem = $state(null);

  const categories = [
    {
      title: "Signature Coffee",

      items: [
        {
          name: "Lunar Latte",
          price: "$8",
          description:
            "Creamy lavender latte with soft moon milk and vanilla foam.",

          details: {
            ingredients: "Espresso, lavender syrup, oat milk, vanilla foam",
            calories: "240 kcal",
            volume: "350 ml",
          },
        },

        {
          name: "Eclipse Espresso",
          price: "$6",
          description: "Dark roasted espresso with smoky chocolate notes.",

          details: {
            ingredients: "Dark roast espresso beans, cocoa crema",
            calories: "90 kcal",
            volume: "120 ml",
          },
        },

        {
          name: "Nebula Matcha",
          price: "$9",
          description: "Premium matcha with silky cold vanilla cream.",

          details: {
            ingredients: "Ceremonial matcha, oat milk, vanilla cream",
            calories: "210 kcal",
            volume: "400 ml",
          },
        },
      ],
    },

    {
      title: "Desserts",

      items: [
        {
          name: "Milky Way Cheesecake",
          price: "$12",
          description: "Soft cheesecake topped with galaxy berry glaze.",

          details: {
            ingredients: "Cream cheese, blueberry glaze, vanilla biscuit base",
            calories: "430 kcal",
            volume: "1 slice",
          },
        },

        {
          name: "Tiramisu Orbit",
          price: "$11",
          description: "Classic tiramisu with espresso cream layers.",

          details: {
            ingredients: "Mascarpone, espresso, cocoa powder, savoiardi",
            calories: "390 kcal",
            volume: "1 serving",
          },
        },

        {
          name: "Moon Cookies",
          price: "$7",
          description: "Warm chocolate cookies with sea salt caramel.",

          details: {
            ingredients: "Dark chocolate, caramel, sea salt, butter",
            calories: "310 kcal",
            volume: "3 cookies",
          },
        },
      ],
    },

    {
      title: "Night Specials",

      items: [
        {
          name: "Galaxy Cold Brew",
          price: "$10",
          description: "Slow brewed coffee infused with vanilla night syrup.",

          details: {
            ingredients: "Cold brew coffee, vanilla syrup, sweet cream",
            calories: "180 kcal",
            volume: "450 ml",
          },
        },

        {
          name: "Lavender Dream Tea",
          price: "$8",
          description: "Relaxing floral tea for calm midnight conversations.",

          details: {
            ingredients: "Lavender flowers, chamomile, vanilla extract",
            calories: "70 kcal",
            volume: "400 ml",
          },
        },
      ],
    },
  ];
</script>

<section class="menu-page">
  <div class="glow glow-1"></div>
  <div class="glow glow-2"></div>

  <div class="hero">
    <p class="label">Moonbrew Menu</p>

    <h1>Crafted drinks & midnight desserts</h1>

    <p class="subtitle">
      Every drink is designed to feel warm, dreamy and unforgettable.
    </p>
  </div>

  <div class="categories">
    {#each categories as category}
      <div class="category">
        <div class="category-top">
          <h2>
            {category.title}
          </h2>
        </div>

        <div class="items">
          {#each category.items as item}
            <div class="item">
              <div class="left">
                <div class="top-row">
                  <div>
                    <h3>
                      {item.name}
                    </h3>

                    <p>
                      {item.description}
                    </p>
                  </div>
                </div>

                {#if openedItem === item.name}
                  <div class="details">
                    <div>
                      <span> Ingredients </span>

                      <p>
                        {item.details.ingredients}
                      </p>
                    </div>

                    <div class="meta">
                      <div>
                        <span> Calories </span>

                        <p>
                          {item.details.calories}
                        </p>
                      </div>

                      <div>
                        <span> Volume </span>

                        <p>
                          {item.details.volume}
                        </p>
                      </div>
                    </div>
                  </div>
                {/if}
              </div>

              <div class="right">
                <span class="price">
                  {item.price}
                </span>

                <button
                  class="expand"
                  onclick={() => {
                    openedItem = openedItem === item.name ? null : item.name;
                  }}
                >
                  ↓
                </button>
              </div>
            </div>
          {/each}
        </div>
      </div>
    {/each}
  </div>
</section>

<style>
  .menu-page {
    position: relative;
    min-height: 100vh;
    overflow: hidden;
    padding: 10rem 8% 6rem;
  }

  .hero {
    position: relative;
    z-index: 2;
    margin-bottom: 5rem;
  }

  .label {
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.25em;
    margin-bottom: 1rem;
  }

  h1 {
    margin: 0;

    font-size: clamp(3rem, 7vw, 6rem);
    line-height: 1;
  }

  .subtitle {
    margin-top: 2rem;
    max-width: 600px;
    line-height: 1.8;
    color: var(--muted);
    font-size: 1.1rem;
  }

  .categories {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }

  .category {
    padding: 2rem;
    border-radius: 2rem;
    background: var(--glass);
    border: 1px solid var(--border);
    backdrop-filter: blur(20px);
    transition:
      transform 0.35s ease,
      box-shadow 0.35s ease,
      border 0.35s ease;
  }

  .category:hover {
    transform: translateY(-5px);
    border: 1px solid rgba(203, 166, 247, 0.3);
    box-shadow: 0 0 40px rgba(203, 166, 247, 0.08);
  }

  .category-top {
    margin-bottom: 2rem;
  }

  h2 {
    margin: 0;
    font-size: 2rem;
  }

  .items {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .item {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .left {
    width: 100%;
    max-width: 700px;
  }

  h3 {
    margin: 0;
    font-size: 1.3rem;
  }

  .item p {
    margin-top: 0.7rem;
    color: var(--muted);
    line-height: 1.7;
  }

  .price {
    color: var(--accent);
    font-size: 1.2rem;
    font-weight: 700;
    white-space: nowrap;
  }

  .right {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    flex-shrink: 0;
  }

  .top-row {
    display: flex;
    gap: 2rem;
  }

  .expand {
    width: 42px;
    height: 42px;
    min-width: 42px;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    background: rgba(255, 255, 255, 0.08);
    color: white;
    font-size: 1rem;
    transition:
      transform 0.25s ease,
      background 0.25s ease;
  }

  .expand:hover {
    transform: scale(1.1);
    background: rgba(203, 166, 247, 0.2);
  }

  .details {
    margin-top: 1.5rem;
    padding: 1.2rem;
    border-radius: 1.2rem;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.06);
    animation: fadeIn 0.35s ease;
  }

  .details span {
    display: block;
    margin-bottom: 0.5rem;
    color: var(--accent);
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
  }

  .details p {
    margin: 0;
    color: var(--muted);
    line-height: 1.7;
  }

  .meta {
    display: flex;
    gap: 3rem;
    margin-top: 1.5rem;
  }

  .glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.4;
  }

  .glow-1 {
    width: 400px;
    height: 400px;
    background: var(--accent);
    top: 100px;
    left: -100px;
  }

  .glow-2 {
    width: 350px;
    height: 350px;
    background: var(--accent-2);
    bottom: 0;
    right: -100px;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    .item {
      flex-direction: column;
    }

    .meta {
      flex-direction: column;
      gap: 1rem;
    }
  }
</style>
