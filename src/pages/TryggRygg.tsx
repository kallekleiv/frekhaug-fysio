export default function TryggRygg() {
  return (
    <div className="page">
      <div className="max-w-2xl">
        <h1>Trygg rygg</h1>
        <p className="mt-5">
          Fysiogruppe for alle som ønsker å øke styrke og bevegelighet i rygg, nakke og hofter.
        </p>
        <p className="mt-6 border-l-4 border-sky-800 pl-4 text-gray-900">
          Gruppen har pause og starter opp igjen etter påske 2027.
        </p>
        <p className="mt-6">
          Gruppen samles hver tirsdag etter kl. 18:00. Vi trener under tett veiledning i små
          grupper, slik at du får god individuell oppfølging. Tilbudet passer de fleste nivåer, både
          deg som ikke har trent før, og deg som ønsker tyngre trening.
        </p>
        <p className="mt-6">
          Er du interessert eller har spørsmål? Ring Solveig på{' '}
          <a href="tel:+4791576181" className="link whitespace-nowrap">91 57 61 81</a>.
        </p>
      </div>

      {/* aspect-video also crops away the black bars at the sides of these photos. */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        <img
          src="/images/tryggrygg_1.webp"
          alt="Hofteløft på matte i treningsrommet"
          width={1600}
          height={738}
          className="w-full aspect-video object-cover rounded-md"
        />
        <img
          src="/images/tryggrygg_2.webp"
          alt="Øvelse på alle fire med strakt arm og bein"
          width={1200}
          height={554}
          className="w-full aspect-video object-cover rounded-md"
        />
      </div>
    </div>
  )
}
