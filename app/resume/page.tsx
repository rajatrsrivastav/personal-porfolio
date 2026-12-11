export default function Page() {
  return (
    <main id="main-content" className="document">
      <p className="label">Résumé</p>
      <h1>Rajat Srivastav</h1>
      <p>Full-stack engineer · India</p>
      <a href="mailto:rajatrsrivastav810@gmail.com">
        rajatrsrivastav810@gmail.com
      </a>
      <h2>Education</h2>
      <p>
        B.Tech Data Science, Newton School of Technology, Rishihood University,
        2024–2028.
        <br />
        BS AI &amp; ML, IIT Guwahati, 2024–2028.
      </p>
      <h2>Safcurl Technologies</h2>
      <p>Full Stack Engineer Intern · Remote · April–August 2026</p>
      <ul>
        <li>
          Built Razorpay webhook handlers for an authorize-then-capture billing
          flow and automated status emails through Resend.
        </li>
        <li>
          Implemented authentication and API routing across backend services so
          every request carried a verified user identity.
        </li>
        <li>
          Provisioned AWS EC2 environments with Terraform and configured
          OIDC-based remote access.
        </li>
      </ul>
      <h2>Open source</h2>
      <p>
        OSS Grid founder, September 2026–present. Kuadrant MCP Gateway
        contributor, June–September 2026, with eight merged PRs.
      </p>
      <h2>Recognition</h2>
      <p>
        WorldQuant BRAIN Research Consultant. NST Excellence Grant for ETHGlobal
        Mumbai and Devcon 8.
      </p>
    </main>
  );
}
