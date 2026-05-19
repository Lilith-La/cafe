<section id="about" class="about">
  <div class="glow"></div>

  <div class="left">
    <p class="label">About Us</p>

    <h2>Built for dreamers, artists and midnight thinkers.</h2>

    <p class="description">
      Moonbrew started as a tiny late-night coffee spot hidden between neon
      streets and rainy windows. We created a space where people could slow
      down, create, talk, and disappear from the noise of the city.
    </p>

    <div class="stats">
      <div>
        <h3>24/7</h3>
        <p>Open Daily</p>
      </div>

      <div>
        <h3>12k+</h3>
        <p>Visitors</p>
      </div>

      <div>
        <h3>4.9</h3>
        <p>Rating</p>
      </div>
    </div>
  </div>

  <div class="right">
    <div class="image-card">
      <div class="circle"></div>

      <div class="small-card">
        <p>Most Loved</p>
        <h4>Lunar Latte</h4>
      </div>
    </div>
  </div>
</section>

<style>
  .about {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
    align-items: center;
    padding: 8rem 8% 10rem;
  }

  .label {
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.25em;
    margin-bottom: 1rem;
  }

  h2 {
    margin: 0;
    font-size: clamp(2.8rem, 5vw, 5rem);
    line-height: 1.05;
    max-width: 600px;
  }

  .description {
    margin-top: 2rem;
    color: var(--muted);
    line-height: 1.9;
    max-width: 540px;
    font-size: 1.05rem;
  }

  .stats {
    display: flex;
    gap: 3rem;
    margin-top: 3rem;
  }

  .stats h3 {
    margin: 0;
    font-size: 2rem;
    color: var(--accent);
  }

  .stats p {
    margin-top: 0.5rem;
    color: var(--muted);
  }

  .right {
    display: flex;
    justify-content: center;
  }

  .image-card {
    position: relative;
    width: 420px;
    height: 520px;
    border-radius: 2.5rem;
    background: linear-gradient(
      135deg,
      rgba(203, 166, 247, 0.18),
      rgba(137, 220, 235, 0.08)
    );
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(20px);
    overflow: hidden;
  }

  .circle {
    position: absolute;
    width: 260px;
    height: 260px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(203, 166, 247, 0.8),
      transparent 70%
    );
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .small-card {
    position: absolute;
    left: 30px;
    bottom: 40px;
    padding: 1.2rem 1.4rem;
    border-radius: 1.5rem;
    background: rgba(15, 15, 20, 0.7);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .small-card p {
    margin: 0;
    font-size: 0.9rem;
    color: var(--muted);
  }

  .small-card h4 {
    margin: 0.4rem 0 0;
    font-size: 1.3rem;
  }

  .glow {
    position: absolute;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: rgba(137, 220, 235, 0.08);
    filter: blur(120px);
    right: -150px;
    top: 100px;
  }

  @media (max-width: 900px) {
    .about {
      grid-template-columns: 1fr;
    }
    .image-card {
      width: 100%;
      max-width: 420px;
    }
    .stats {
      flex-wrap: wrap;
      gap: 2rem;
    }
  }
</style>
