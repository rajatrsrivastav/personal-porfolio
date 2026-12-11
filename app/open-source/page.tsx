import Ledger from "../v2/Ledger";
export default function Page() {
  return (
    <main id="main-content">
      <div className="document">
        <h1>
          Kuadrant <span className="serif">ledger</span>
        </h1>
        <p>
          Eight merged contributions to Kuadrant MCP Gateway, a CNCF project.
        </p>
      </div>
      <Ledger />
    </main>
  );
}
