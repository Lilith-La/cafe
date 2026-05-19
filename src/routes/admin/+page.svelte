<script>
  import { onMount } from "svelte";

  onMount(() => {
    const isAuth = localStorage.getItem("moonbrew-auth");

    if (!isAuth) {
      window.location.href = "/login";
    }
  });

  const reservations = [
    {
      name: "Emma Stone",
      email: "emma@moon.com",
      date: "May 20 — 8:00 PM",
      guests: 2,
    },

    {
      name: "Noah Wilson",
      email: "noah@moon.com",
      date: "May 20 — 9:30 PM",
      guests: 4,
    },

    {
      name: "Sophia Lee",
      email: "sophia@moon.com",
      date: "May 21 — 7:00 PM",
      guests: 3,
    },
  ];
</script>

<section class="admin">
  <div class="glow glow-1"></div>
  <div class="glow glow-2"></div>

  <div class="top">
    <div>
      <p class="label">Moonbrew Admin</p>

      <h1>Café Dashboard</h1>
    </div>

    <a href="/" class="back"> ← Back Home </a>
  </div>

  <div class="stats">
    <div class="stat-card">
      <span> Today's Guests </span>

      <h2>42</h2>
    </div>

    <div class="stat-card">
      <span> Reservations </span>

      <h2>16</h2>
    </div>

    <div class="stat-card">
      <span> Revenue </span>

      <h2>$1,284</h2>
    </div>
  </div>

  <div class="table-card">
    <div class="table-top">
      <h2>Recent Reservations</h2>

      <div class="badge">Live</div>
    </div>

    <div class="table">
      {#each reservations as reservation}
        <div class="row">
          <div>
            <h3>
              {reservation.name}
            </h3>

            <p>
              {reservation.email}
            </p>
          </div>

          <div class="date">
            {reservation.date}
          </div>

          <div class="guests">
            {reservation.guests} guests
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .admin {
    position: relative;

    min-height: 100vh;

    overflow: hidden;

    padding: 10rem 8% 6rem;
  }

  .top {
    position: relative;

    z-index: 2;

    display: flex;

    justify-content: space-between;
    align-items: center;

    margin-bottom: 4rem;
  }

  .label {
    color: var(--accent);

    text-transform: uppercase;

    letter-spacing: 0.25em;

    margin-bottom: 1rem;
  }

  h1 {
    margin: 0;

    font-size: clamp(3rem, 6vw, 5rem);
  }

  .back {
    text-decoration: none;

    color: white;

    padding: 1rem 1.4rem;

    border-radius: 999px;

    background: rgba(255, 255, 255, 0.08);

    border: 1px solid rgba(255, 255, 255, 0.08);

    transition:
      transform 0.25s ease,
      background 0.25s ease;
  }

  .back:hover {
    transform: translateY(-3px);

    background: rgba(203, 166, 247, 0.15);
  }

  .stats {
    position: relative;

    z-index: 2;

    display: grid;

    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));

    gap: 2rem;

    margin-bottom: 3rem;
  }

  .stat-card {
    padding: 2rem;

    border-radius: 2rem;

    background: var(--glass);

    border: 1px solid var(--border);

    backdrop-filter: blur(20px);
  }

  .stat-card span {
    color: var(--muted);

    font-size: 0.9rem;
  }

  .stat-card h2 {
    margin: 1rem 0 0;

    font-size: 3rem;
  }

  .table-card {
    position: relative;

    z-index: 2;

    padding: 2rem;

    border-radius: 2rem;

    background: var(--glass);

    border: 1px solid var(--border);

    backdrop-filter: blur(20px);
  }

  .table-top {
    display: flex;

    justify-content: space-between;
    align-items: center;

    margin-bottom: 2rem;
  }

  .badge {
    padding: 0.5rem 1rem;

    border-radius: 999px;

    background: rgba(134, 239, 172, 0.15);

    color: #86efac;

    font-size: 0.9rem;
  }

  .table {
    display: flex;

    flex-direction: column;

    gap: 1rem;
  }

  .row {
    display: grid;

    grid-template-columns: 2fr 1fr 120px;

    align-items: center;

    gap: 2rem;

    padding: 1.5rem;

    border-radius: 1.5rem;

    background: rgba(255, 255, 255, 0.04);

    border: 1px solid rgba(255, 255, 255, 0.05);

    transition:
      transform 0.25s ease,
      background 0.25s ease;
  }

  .row:hover {
    transform: translateY(-3px);

    background: rgba(255, 255, 255, 0.06);
  }

  h3 {
    margin: 0;
  }

  .row p {
    margin-top: 0.4rem;

    color: var(--muted);
  }

  .date,
  .guests {
    color: var(--muted);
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

    top: 50px;
    left: -100px;
  }

  .glow-2 {
    width: 300px;
    height: 300px;

    background: var(--accent-2);

    bottom: 0;
    right: -100px;
  }

  @media (max-width: 768px) {
    .top {
      flex-direction: column;

      align-items: flex-start;

      gap: 2rem;
    }

    .row {
      grid-template-columns: 1fr;

      gap: 1rem;
    }
  }
</style>
