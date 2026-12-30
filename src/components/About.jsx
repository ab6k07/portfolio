export default function About() {
  return (
    <section id="about" className="relative">
      <div className="section-head mb-3">
        <span className="kicker">01</span>
        <h2>About</h2>
        <p>
          I'm a final-year B.Tech CSE (Cloud Computing) student at Alliance
          University, Bengaluru, graduating in 2027, and a startup co-founder
          seeking a software engineering internship. I build cloud-native,
          full-stack products and enjoy owning features end to end — from
          architecture and APIs to UI and deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h3 className="font-semibold text-lg text-foreground mb-2">What I do</h3>
          <p className="text-muted text-sm leading-relaxed">
            I build full-stack web applications with React, Node.js and REST
            APIs, with hands-on experience in cloud fundamentals, LLM
            integration and product ownership.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="font-semibold text-lg text-foreground mb-2">What I'm focused on</h3>
          <ul className="text-muted text-sm leading-relaxed list-disc pl-5 space-y-2">
            <li>Cloud-native full-stack development</li>
            <li>Scalable architecture and cost-aware design</li>
            <li>LLM integration and local AI tooling</li>
            <li>Product ownership from idea to shipped feature</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
