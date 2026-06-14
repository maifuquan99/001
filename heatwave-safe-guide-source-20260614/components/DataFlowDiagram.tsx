import { systemFlow } from "@/data/mockData";

export function DataFlowDiagram() {
  return (
    <section className="contrast-surface rounded-lg border border-orange-100 bg-white p-6 shadow-soft">
      <p className="text-lg font-black text-ember">시스템 흐름</p>
      <h2 className="mt-2 text-3xl font-black">측정에서 긴급 연계까지</h2>
      <div className="mt-6 grid gap-4 lg:grid-cols-5">
        {systemFlow.map(({ title, desc, Icon }, index) => (
          <article className="relative rounded-lg bg-cream p-5" key={title}>
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-ember">
                <Icon size={24} />
              </span>
              <span className="text-3xl font-black text-orange-200">{index + 1}</span>
            </div>
            <h3 className="mt-4 text-2xl font-black">{title}</h3>
            <p className="mt-2 leading-relaxed text-stone-700">{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
