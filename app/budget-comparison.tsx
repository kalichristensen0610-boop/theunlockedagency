export function BudgetComparison() {
  return <section className="drawing spend" aria-labelledby="spend-title">
    <div className="wrap area grid">
      <div><div className="tag">Run the numbers</div>
      <h2 id="spend-title">Where else could your <em>retainer go?</em></h2>
      <p>At $3,500 a month, management fees add up to $42,000 a year. What would that mean for your team, your equipment or the next campaign you want to run?</p>
      <p>To compare costs fairly, factor in the 12-week build, software, hosting and your team’s time. Ad spend is separate either way.</p></div>
      <figure className="fee-chart">
        <figcaption>One year of agency fees</figcaption>
        <div className="fee-legend"><span>Monthly retainer</span><span>12-month cost</span></div>
        {[2000,3000,3500,4000,5000].map(v=><div className="fee-item" key={v}>
          <span>${v.toLocaleString("en-US")}</span><div><i style={{width:v/50+"%"}}/></div><strong>${(v*12).toLocaleString("en-US")}</strong>
        </div>)}
        <div className="graph-note">Illustrative fees before ad spend. Actual agency pricing varies.</div>
      </figure>
    </div>
  </section>
}
