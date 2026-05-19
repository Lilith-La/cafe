<script>
  let username = $state("");
  let password = $state("");

  let error = $state("");

  function login() {
    if (username === "admin" && password === "moonbrew") {
      localStorage.setItem("moonbrew-auth", "true");

      window.location.href = "/admin";
    } else {
      error = "Invalid credentials";
    }
  }
</script>

<section class="login">
  <div class="glow glow-1"></div>
  <div class="glow glow-2"></div>

  <div class="card">
    <p class="label">Moonbrew Staff</p>

    <h1>Admin Access</h1>

    <p class="subtitle">Enter your credentials to access the café dashboard.</p>

    <input type="text" placeholder="Username" bind:value={username} />

    <input type="password" placeholder="Password" bind:value={password} />

    {#if error}
      <p class="error">
        {error}
      </p>
    {/if}

    <button onclick={login}> Enter Dashboard </button>
  </div>
</section>

<style>
  .login {
    position: relative;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    padding: 2rem;
  }

  .card {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 420px;
    padding: 3rem;
    border-radius: 2rem;
    background: var(--glass);
    border: 1px solid var(--border);
    backdrop-filter: blur(20px);
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .label {
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.25em;
  }

  h1 {
    margin: 0;
    font-size: 3rem;
  }

  .subtitle {
    color: var(--muted);
    line-height: 1.7;
    margin-bottom: 1rem;
  }

  input {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 1rem;
    padding: 1rem;
    color: white;
    outline: none;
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

  .error {
    color: #fca5a5;
  }

  .glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.4;
  }

  .glow-1 {
    width: 350px;
    height: 350px;
    background: var(--accent);
    top: 100px;
    left: -100px;
  }

  .glow-2 {
    width: 300px;
    height: 300px;
    background: var(--accent-2);
    bottom: 0;
    right: -100px;
  }
</style>
