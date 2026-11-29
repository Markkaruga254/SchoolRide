import StatCounter from './StatCounter'
import Pipeline from './Pipeline'

export default function Safety() {
  return (
    <section id="safety" className="nvb pad">
      <div className="w">
        <span className="k">{'// 03 Safety first'}</span>
        <h2 style={{ marginTop: 10, maxWidth: 720 }}>Every driver verified, before the first ride.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, margin: '40px 0 64px' }}>
          <StatCounter target={4}   label="checks every driver must pass" />
          <StatCounter target={100} suffix="%" label="verified before carrying a child" />
          <StatCounter target={1}   label="weekly payment, simple and clear" />
        </div>
        <Pipeline />
      </div>
    </section>
  )
}
