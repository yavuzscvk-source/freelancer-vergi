// Sayfa sonundaki "Sık sorulan sorular" bölümü. sorular: [{ s: "Soru?", c: <>Cevap</> }]
export default function SSS({ sorular }) {
  return (
    <>
      <h2>Sık sorulan sorular</h2>
      {sorular.map((q) => (
        <div key={q.s}>
          <h3>{q.s}</h3>
          <p>{q.c}</p>
        </div>
      ))}
    </>
  );
}
