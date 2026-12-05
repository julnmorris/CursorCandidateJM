import { millennium } from "@/content/millennium";

export function Millennium() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
      <p className="eyebrow">Prospecting account plan · Prepared for Chris Carr</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Millennium Management</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-mist">{millennium.thesis}</p>
      <p className="mt-4 max-w-3xl leading-7 text-muted">{millennium.firstAsk}</p>
      {millennium.sections.map((section) => (
        <section key={section.title} className="mt-10 border-t border-line pt-6">
          <h2 className="mb-3 text-2xl font-semibold">{section.title}</h2>
          {section.rows.map(([label, copy]) => section.expandable ? (
            <details key={label} className="border-b border-line py-3">
              <summary className="focus-ring cursor-pointer font-medium">{label}</summary>
              <p className="mt-2 leading-7 text-muted">{copy}</p>
            </details>
          ) : (
            <div key={label} className="py-3">
              <h3 className="font-medium">{label}</h3>
              <p className="mt-1 leading-7 text-muted">{copy}</p>
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}
