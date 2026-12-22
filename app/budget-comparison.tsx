export function BudgetComparison() {
  return <section className="drawing spend" aria-labelledby="spend-title">
    <div className="wrap area grid">
      <div><div className="tag">After week 12</div>
      <h2 id="spend-title">Who should <em>run it?</em></h2>
      <p>Hiring an agency is a lot like hiring someone for your team. If you’re booked solid, having a partner run your campaigns can be worth every dollar. If you have the time or someone ready to take over, we’ll show you how to bring it in-house.</p>
      <p>A $3,500 monthly retainer adds up to $42,000 a year. Compare that with the cost of the build, training and your team’s time. Include software, hosting and ad spend in either budget.</p></div>
      <figure className="fee-chart">
        <figcaption>What a monthly fee costs over a year</figcaption>
        <div className="fee-legend"><span>Monthly retainer</span><span>12-month cost</span></div>
        {[2000,3000,3500,4000,5000].map(v=><div className="fee-item" key={v}>
          <span>${v.toLocaleString("en-US")}</span><div><i style={{width:v/50+"%"}}/></div><strong>${(v*12).toLocaleString("en-US")}</strong>
        </div>)}
        <div className="graph-note">Illustrative fees before ad spend. Actual agency pricing varies.</div>
      </figure>
    </div>
  </section>
}
