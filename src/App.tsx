const pages = Array.from({ length: 13 }, (_, index) => `/page${index + 1}.png`);

function App() {
  return (
    <main className="invitation">
      <h1 className="sr-only">Nidhi &amp; Keval Wedding Invitation</h1>
      <div className="pages" aria-label="Wedding invitation pages">
        {pages.map((page, index) => (
          <section className="page" key={page}>
            <img
              src={page}
              alt={`Wedding invitation page ${index + 1}`}
              loading={index < 2 ? 'eager' : 'lazy'}
            />
          </section>
        ))}
      </div>
    </main>
  );
}

export default App;
