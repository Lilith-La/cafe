<script>
  function scrollToSection(id) {
    document.querySelector(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }
</script>

<section id="home" class="hero">
  <div class="glow glow-1"></div>
  <div class="glow glow-2"></div>

  <div class="particles">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </div>

  <div class="content">
    <p class="label">Moonbrew Café</p>

    <h1>
      Coffee for people
      <span>who stay awake</span>
      with their dreams.
    </h1>

    <p class="description">
      A modern late-night café made for dreamers, artists and night owls.
    </p>

    <div class="buttons">
      <button
        onclick={() => {
          window.location.assign("/menu");
        }}
      >
        View Menu
      </button>

      <button class="secondary" onclick={() => scrollToSection("#contact")}>
        Book a Table
      </button>
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding: 4rem 8%;
    overflow: hidden;
    background: radial-gradient(
        circle at top left,
        rgba(203, 166, 247, 0.15),
        transparent 30%
      ),
      radial-gradient(
        circle at bottom right,
        rgba(137, 220, 235, 0.12),
        transparent 30%
      ),
      #0f0f14;
  }

  .content {
    position: relative;
    z-index: 2;
    max-width: 720px;
    animation: fadeUp 1s ease;
  }

  .label {
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.3em;
    margin-bottom: 1rem;
    font-size: 0.9rem;
  }

  h1 {
    margin: 0;
    font-size: clamp(3.5rem, 8vw, 7rem);
    line-height: 0.95;
  }

  h1 span {
    color: var(--accent);
  }

  .description {
    margin-top: 1.5rem;
    max-width: 520px;
    font-size: 1.1rem;
    line-height: 1.7;
    color: var(--muted);
  }

  .buttons {
    display: flex;
    gap: 1rem;
    margin-top: 2.5rem;
  }

  button {
    border: none;
    cursor: pointer;
    padding: 1rem 1.6rem;
    border-radius: 999px;
    font-size: 1rem;
    font-weight: 600;
    transition:
      transform 0.25s ease,
      background 0.25s ease;
  }

  button:hover {
    transform: translateY(-3px);
  }

  button:first-child {
    background: var(--accent);
    color: #111;
    box-shadow: 0 0 30px rgba(203, 166, 247, 0.35);
  }

  .secondary {
    background: var(--glass);
    color: white;
    border: 1px solid var(--border);
    backdrop-filter: blur(12px);
  }

  .glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.5;
  }

  .glow-1 {
    width: 400px;
    height: 400px;
    background: var(--accent);
    top: -100px;
    left: -100px;
  }

  .glow-2 {
    width: 300px;
    height: 300px;
    background: var(--accent-2);
    right: -50px;
    bottom: -50px;
  }

  @media (max-width: 768px) {
    .hero {
      padding-top: 5rem;
    }

    .buttons {
      flex-direction: column;
      align-items: flex-start;
    }

    h1 {
      font-size: 4rem;
    }
  }

  .particles span {
    position: absolute;
    width: 6px;
    height: 6px;
    background: white;
    border-radius: 50%;
    opacity: 0.2;
    animation: float 8s infinite ease-in-out;
  }

  .particles span:nth-child(1) {
    top: 20%;
    left: 15%;
  }

  .particles span:nth-child(2) {
    top: 70%;
    left: 30%;
    animation-delay: 2s;
  }

  .particles span:nth-child(3) {
    top: 40%;
    right: 20%;
    animation-delay: 4s;
  }

  .particles span:nth-child(4) {
    bottom: 15%;
    right: 10%;
    animation-delay: 1s;
  }

  @keyframes float {
    0%,
    100% {
      transform: translateY(0px);
    }

    50% {
      transform: translateY(-20px);
    }
  }
  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(40px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
