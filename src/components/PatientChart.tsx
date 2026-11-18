/**
 * "Patient chart" summary of Housebroken, shown beside the book description.
 * Copy is a draft written from David's blurb: get his OK before launch.
 */
const rows: { label: string; value: string; alert?: boolean }[] = [
  { label: 'Patient', value: 'Rexie (dog)' },
  { label: 'Symptoms', value: 'Stops talking only for pizza' },
  { label: 'Caregivers', value: 'Jack & Elliot (twins)' },
  { label: 'Known threats', value: 'Mrs. Binks, Bobby Beeswax' },
  { label: 'Outbreak', value: 'Bizarre. Town-wide.' },
  { label: 'Prognosis', value: 'Laugh out loud', alert: true },
];

export default function PatientChart() {
  return (
    <aside className="rx-chart" aria-label="Patient chart: a quick summary of Housebroken">
      <div className="rx-chart__head">
        <span>PATIENT CHART</span>
        <span>COUGHINGTON GEN.</span>
      </div>
      <dl className="rx-chart__list">
        {rows.map((row) => (
          <div key={row.label} className="rx-chart__row">
            <dt>{row.label.toUpperCase()}</dt>
            <dd className={row.alert ? 'rx-red' : undefined}>{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="rx-chart__warn">WARNING: NOT A CHILDREN&rsquo;S BOOK</p>
    </aside>
  );
}
