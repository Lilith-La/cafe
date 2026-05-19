<script>
  let booked = $state(false);
  let loading = $state(false);

  let name = $state("");
  let email = $state("");
  let date = $state("");

  async function reserveTable() {
    if (!name || !email || !date) {
      alert("Please fill all fields");
      return;
    }

    try {
      loading = true;

      const response = await fetch("/api/reserve", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          email,
          date,
        }),
      });

      await response.json();

      loading = false;

      booked = true;
    } catch (error) {
      loading = false;

      console.error(error);
    }
  }
</script>

<section id="contact" class="contact">
  <div class="content">
    <p class="label">Contact</p>

    <h2>Come visit us after sunset.</h2>

    <p class="description">
      We’re open every night for coffee, conversations and quiet moments.
    </p>

    <div class="info">
      <div class="item">
        <span>Location</span>
        <p>21 Moon Street, Night City</p>
      </div>

      <div class="item">
        <span>Hours</span>
        <p>24/7 — Always Open</p>
      </div>

      <div class="item">
        <span>Email</span>
        <p>hello@moonbrew.com</p>
      </div>
    </div>
  </div>

  <div class="card">
    {#if booked}
      <div class="success">
        <div class="icon">✨</div>

        <h3>Reservation Confirmed</h3>

        <p>
          Thank you, {name}. Your table has been reserved for {date}. We can’t
          wait to see you at Moonbrew Café.
        </p>

        <button
          type="button"
          onclick={() => {
            booked = false;
            name = "";
            email = "";
            date = "";
          }}
        >
          Book Another Table
        </button>
      </div>
    {:else}
      <h3>Reserve a table</h3>

      <input type="text" placeholder="Your name" bind:value={name} />

      <input type="email" placeholder="Email" bind:value={email} />

      <input type="text" placeholder="Date & Time" bind:value={date} />

      <button type="button" onclick={reserveTable}>
        {#if loading}
          Sending...
        {:else}
          Book Now
        {/if}
      </button>
    {/if}
  </div>
</section>

<style>
  .contact {
    padding: 8rem 8% 10rem;
    display: grid;
    grid-template-columns: 1fr 420px;
    gap: 4rem;
    align-items: center;
  }

  .label {
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.25em;
    margin-bottom: 1rem;
  }

  h2 {
    font-size: clamp(2.8rem, 5vw, 5rem);
    margin: 0;
    line-height: 1.05;
  }

  .description {
    margin-top: 2rem;
    max-width: 500px;
    line-height: 1.8;
    color: var(--muted);
  }

  .info {
    margin-top: 3rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .item span {
    color: var(--accent);
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
  }

  .item p {
    margin-top: 0.5rem;
    font-size: 1.1rem;
  }

  .card {
    padding: 2rem;
    border-radius: 2rem;
    background: var(--glass);
    border: 1px solid var(--border);
    backdrop-filter: blur(20px);
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .card h3 {
    margin-top: 0;
    font-size: 2rem;
  }

  input {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 1rem;
    padding: 1rem;
    color: white;
    outline: none;
  }

  input::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  button {
    margin-top: 1rem;
    border: none;
    padding: 1rem;
    border-radius: 999px;
    background: var(--accent);
    color: #111;
    font-weight: 700;
    cursor: pointer;
    transition:
      transform 0.25s ease,
      box-shadow 0.25s ease;
  }

  button:hover {
    transform: translateY(-3px);
    box-shadow: 0 0 30px rgba(203, 166, 247, 0.35);
  }

  @media (max-width: 900px) {
    .contact {
      grid-template-columns: 1fr;
    }
  }
  .success {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    min-height: 320px;
    animation: fadeIn 0.5s ease;
  }

  .success h3 {
    margin-top: 1rem;
    font-size: 2rem;
  }

  .success p {
    margin-top: 1rem;
    line-height: 1.8;
    color: var(--muted);
    max-width: 320px;
  }

  .icon {
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: rgba(203, 166, 247, 0.15);
    font-size: 2rem;
    box-shadow: 0 0 40px rgba(203, 166, 247, 0.25);
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(15px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
