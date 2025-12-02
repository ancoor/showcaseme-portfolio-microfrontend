import PortfolioRenderer from "./components/PortfolioRenderer";

function App() {
  // This is the standalone view of the microfrontend.
  // We render the PortfolioRenderer with a default/test username to verify it works.
  return <PortfolioRenderer username="ancoor" theme="cyberpunk" />;
}

export default App;
