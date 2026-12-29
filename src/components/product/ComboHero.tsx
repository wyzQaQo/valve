import { Link } from '@/i18n/navigation';
import { ParsedAttribute, BaseType } from '@/data/valves';

const TYPE_COLORS: Record<string, string> = {
  actuation: 'border-blue-400/30 bg-blue-400/10 text-blue-300',
  material: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  connection: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  pressure: 'border-purple-400/30 bg-purple-400/10 text-purple-300',
};

interface ComboHeroProps {
  title: string;
  valve: BaseType;
  attrs: ParsedAttribute[];
  actuation?: ParsedAttribute;
  material?: ParsedAttribute;
  connection?: ParsedAttribute;
  pressure?: ParsedAttribute;
}

export function ComboHero({
  title,
  valve,
  attrs,
  actuation,
  material,
  connection,
  pressure,
}: ComboHeroProps) {
  return (
    <section className="relative py-14 lg:py-18 overflow-hidden bg-[var(--bg-surface)] border-b border-[var(--border)]">
      <div className="absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
      <div className="container-grid relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div>
            <div className="flex flex-wrap gap-2 mb-5">
              {attrs.map((attr) => (
                <span
                  key={`${attr.type}-${attr.slug}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${TYPE_COLORS[attr.type] || 'border-[var(--border)] bg-white/5 text-[var(--text-secondary)]'}`}
                >
                  {attr.name}
                </span>
              ))}
            </div>

            <h1 className="text-3xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-5 leading-[1.15]">
              {title}
            </h1>

            <p className="text-[var(--text-secondary)] text-base lg:text-lg leading-relaxed mb-8 max-w-2xl">
              {actuation && `${actuation.name} actuation (${actuation.detail || 'industrial drive'}). `}
              {connection && `${connection.name} end connection per ${connection.detail || 'ASME/EN'}. `}
              {material && `Pressure boundary in ${material.name}. `}
              {pressure && `Rated to ${pressure.name} (${pressure.detail || ''}). `}
              {valve.desc}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/rfq?product=${encodeURIComponent(title)}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[#0284c7] transition-colors"
              >
                Request Technical Quote
              </Link>
              <Link
                href={`/products/${valve.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border-strong)] text-[var(--text-secondary)] font-medium rounded-xl hover:bg-white/5 transition-colors"
              >
                View {valve.name} Family
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-base)] aspect-[4/3]">
            <img
              src={valve.image}
              alt={`${title} industrial valve assembly`}
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
