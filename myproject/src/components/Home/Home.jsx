import "./Home.css";

function Home({ setPage }) {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Elite Picks</h1>
          <p>Your one-stop shop for stylish & modern products</p>
          <button onClick={() => setPage("about")}>Shop Now</button>
        </div>
      </section>
    </div>
  );
}

export default Home;
