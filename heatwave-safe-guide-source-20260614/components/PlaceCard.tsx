import { Clock, MapPin, Navigation } from "lucide-react";

type PlaceCardProps = {
  name: string;
  address: string;
  distance: string;
  kind: string;
  open: string;
};

export function PlaceCard({ name, address, distance, kind, open }: PlaceCardProps) {
  return (
    <article className="page-panel panel-pad contrast-surface">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="section-kicker">{kind}</p>
          <h3 className="content-title mt-1 text-2xl">{name}</h3>
        </div>
        <span className="shrink-0 rounded-lg bg-mint px-3 py-2 font-extrabold text-emerald-800">{distance}</span>
      </div>
      <p className="mt-4 flex items-center gap-2 font-semibold leading-7 text-stone-700">
        <MapPin size={18} />
        {address}
      </p>
      <p className="mt-2 flex items-center gap-2 font-semibold leading-7 text-stone-700">
        <Clock size={18} />
        {open}
      </p>
      <button className="focus-ring mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-ember to-safety px-5 py-3 font-extrabold text-white" type="button">
        <Navigation size={20} />
        길 안내
      </button>
    </article>
  );
}
