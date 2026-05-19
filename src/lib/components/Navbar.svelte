<script>
  import { page } from "$app/stores";

  const home = "/";
</script>

<nav>
  <a class="logo" href="/"> Moonbrew </a>

  <div class="links">
    {#if $page.url.pathname !== "/"}
      <a href="/"> Home </a>
    {/if}
    <a href="/menu"> Menu </a>
    <a href="/#about"> About </a>
    <a href="/#contact"> Contact </a>
    <a href="/admin"> Admin </a>
  </div>
</nav>

<style>
  nav {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    padding: 1.8rem 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 100;
    backdrop-filter: blur(16px);
    background: linear-gradient(to bottom, rgba(15, 15, 20, 0.8), transparent);
  }

  .logo {
    color: white;
    text-decoration: none;
    font-size: 1.2rem;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .links {
    display: flex;
    gap: 2rem;
    margin-left: auto;
    padding-left: 4rem;
  }

  .links a {
    color: var(--text);
    text-decoration: none;
    position: relative;
    opacity: 0.8;
    transition: opacity 0.25s ease;
  }

  .links a:hover {
    opacity: 1;
  }

  .links a::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -6px;
    width: 0%;
    height: 2px;
    background: var(--accent);
    transition: width 0.25s ease;
  }

  .links a:hover::after {
    width: 100%;
  }

  @media (max-width: 768px) {
    .links {
      gap: 1rem;
      padding-left: 2rem;
    }
  }
</style>
