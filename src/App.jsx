import Navbar from "./components/Navbar";
import Home from "./pages/Home";

const App = () => {
  return (
    <>
      <Navbar />
      <Home />
      <footer className="footer text-center py-3 mt-5">
  <small>
    © 2026 NewsHub • Built with React • Demo Project
  </small>
</footer>

    </>
  );
};

export default App;
