import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  MessageCircle,
  Phone,
  ScrollText,
  Tent,
  Waves,
  Moon,
  Sun,
  Heart,
  Users,
  Clock3,
} from "lucide-react";
import {
  eventCategories,
  buildWhatsAppLink,
  formatRupiah,
  type EventCategory,
  type Accent,
} from "../data/eventPackages";

const icons: Record<string, typeof Tent> = {
  kemah: Tent,
  outbond: Waves,
  makrab: Moon,
  sikrab: Sun,
  pernikahan: Heart,
};

const accentStyles: Record<
  Accent,
  {
    tabActive: string;
    iconWrap: string;
    gradient: string;
    softBg: string;
    border: string;
    button: string;
    textAccent: string;
    badgeSoft: string;
    dot: string;
  }
> = {
  widuri: {
    tabActive: "bg-widuri-600 text-white",
    iconWrap: "bg-widuri-100 text-widuri-700",
    gradient: "from-widuri-600 to-widuri-800",
    softBg: "bg-widuri-50",
    border: "border-widuri-200",
    button: "bg-widuri-600 hover:bg-widuri-700",
    textAccent: "text-widuri-700",
    badgeSoft: "bg-widuri-100 text-widuri-800",
    dot: "bg-widuri-500",
  },
  terracotta: {
    tabActive: "bg-terracotta-600 text-white",
    iconWrap: "bg-terracotta-100 text-terracotta-700",
    gradient: "from-terracotta-500 to-terracotta-700",
    softBg: "bg-terracotta-50",
    border: "border-terracotta-200",
    button: "bg-terracotta-600 hover:bg-terracotta-700",
    textAccent: "text-terracotta-700",
    badgeSoft: "bg-terracotta-100 text-terracotta-800",
    dot: "bg-terracotta-500",
  },
  gold: {
    tabActive: "bg-gold-700 text-white",
    iconWrap: "bg-gold-100 text-gold-800",
    gradient: "from-gold-500 to-terracotta-600",
    softBg: "bg-gold-50",
    border: "border-gold-200",
    button: "bg-gold-700 hover:bg-gold-800",
    textAccent: "text-gold-800",
    badgeSoft: "bg-gold-100 text-gold-900",
    dot: "bg-gold-500",
  },
  navy: {
    tabActive: "bg-navy-700 text-white",
    iconWrap: "bg-navy-100 text-navy-800",
    gradient: "from-navy-600 to-navy-900",
    softBg: "bg-navy-50",
    border: "border-navy-200",
    button: "bg-navy-700 hover:bg-navy-800",
    textAccent: "text-navy-700",
    badgeSoft: "bg-navy-100 text-navy-900",
    dot: "bg-navy-500",
  },
};

function TermsPanel({ category }: { category: EventCategory }) {
  if (category.terms.length === 0) return null;
  const style = accentStyles[category.accent];
  const gridClass = category.terms.length > 1 ? "md:grid-cols-2" : "max-w-2xl mx-auto";

  return (
    <div className={`mt-12 grid gap-6 ${gridClass}`}>
      {category.terms.map((block, i) => (
        <div
          key={i}
          className={`rounded-2xl border ${style.border} bg-white p-7`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${style.iconWrap}`}
            >
              <ScrollText size={18} />
            </div>
            <div>
              <h4 className="font-bold text-lg leading-tight">
                {block.label ?? "Syarat & Ketentuan"}
              </h4>
              {block.note && (
                <p className="text-xs text-ink-500 mt-0.5">{block.note}</p>
              )}
            </div>
          </div>

          <ul className="mt-5 space-y-2.5">
            {block.items.map((item, idx) => (
              <li key={idx} className="flex gap-2.5 text-sm text-ink-600 leading-6">
                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ContactRow({ category }: { category: EventCategory }) {
  const style = accentStyles[category.accent];

  return (
    <div
      className={`mt-10 rounded-2xl ${style.softBg} border ${style.border} p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6`}
    >
      <div className="space-y-2">
        {category.contacts.map((group) => (
          <div key={group.label} className="flex items-start gap-2.5 text-sm text-ink-700">
            <Phone size={16} className={`mt-0.5 shrink-0 ${style.textAccent}`} />
            <span>
              <span className="font-semibold">{group.label}:</span>{" "}
              {group.numbers.join(" · ")}
            </span>
          </div>
        ))}
      </div>

      <a
        href={buildWhatsAppLink(category.name)}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 ${style.button} text-white px-6 py-3.5 rounded-xl font-semibold transition w-full md:w-auto shrink-0`}
      >
        <MessageCircle size={18} />
        Tanya {category.name} via WhatsApp
      </a>
    </div>
  );
}

function FeaturePlanGrid({ category }: { category: EventCategory }) {
  const style = accentStyles[category.accent];
  const plans = category.plans ?? [];

  return (
    <div
      className={`grid gap-6 mt-10 ${
        plans.length >= 3 ? "md:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"
      }`}
    >
      {plans.map((plan) => (
        <div
          key={plan.id}
          className="relative rounded-2xl border border-cream-300 bg-white p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition duration-300"
        >
          <h4 className="font-display font-bold text-xl">{plan.name}</h4>

          <p className={`font-display font-extrabold text-3xl mt-3 ${style.textAccent}`}>
            {formatRupiah(plan.price)}
            {plan.unit && (
              <span className="text-sm font-sans font-medium text-ink-500">
                {" "}
                {plan.unit}
              </span>
            )}
          </p>

          {(plan.minParticipants > 0 || plan.duration) && (
            <div className="flex flex-wrap gap-2 mt-4">
              {plan.minParticipants > 0 && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-cream-200 text-ink-700 px-3 py-1.5 rounded-full">
                  <Users size={13} />
                  Min {plan.minParticipants} orang
                </span>
              )}
              {plan.duration && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-cream-200 text-ink-700 px-3 py-1.5 rounded-full">
                  <Clock3 size={13} />
                  {plan.duration}
                </span>
              )}
            </div>
          )}

          <ul className="mt-5 space-y-2 flex-1">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-ink-600">
                <Check size={16} className={`shrink-0 mt-0.5 ${style.textAccent}`} />
                {feature}
              </li>
            ))}
          </ul>

          <a
            href={buildWhatsAppLink(category.name, plan.name)}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-6 text-sm font-semibold ${style.textAccent} hover:underline inline-flex items-center gap-1.5`}
          >
            Tanya paket ini
            <MessageCircle size={14} />
          </a>
        </div>
      ))}
    </div>
  );
}

function CampingSection({ category }: { category: EventCategory }) {
  const plans = category.campingPlans ?? [];
  const [activePlanId, setActivePlanId] = useState(plans[0]?.id);
  const plan = plans.find((p) => p.id === activePlanId) ?? plans[0];
  const style = accentStyles[category.accent];

  if (!plan) return null;

  return (
    <div className="mt-10">
      <div className="flex gap-3">
        {plans.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePlanId(p.id)}
            className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition ${
              p.id === plan.id
                ? style.tabActive
                : "bg-cream-200 text-ink-700 hover:bg-cream-300"
            }`}
          >
            {p.name}
            <span className="block text-xs font-normal opacity-80">
              {p.duration}
            </span>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-8 mt-8">
        <div className="lg:col-span-2 grid grid-cols-1 gap-3">
          {plan.tiers.map((tier) => (
            <div
              key={tier.minParticipants}
              className={`rounded-2xl border ${style.border} bg-white p-5`}
            >
              <p className={`font-display font-extrabold text-2xl ${style.textAccent}`}>
                {formatRupiah(tier.price)}
              </p>
              <p className="text-xs text-ink-500 mt-1">
                /orang &middot; min {tier.minParticipants} peserta
              </p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3 rounded-2xl bg-white border border-cream-300 p-7">
          <h4 className="font-bold text-lg">Fasilitas {plan.name}</h4>
          <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
            {plan.facilities.map((facility) => (
              <li key={facility} className="flex items-start gap-2 text-sm text-ink-600">
                <Check size={16} className={`shrink-0 mt-0.5 ${style.textAccent}`} />
                {facility}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Packages() {
  const [activeId, setActiveId] = useState(eventCategories[0].id);
  const active = eventCategories.find((c) => c.id === activeId) ?? eventCategories[0];
  const style = accentStyles[active.accent];

  return (
    <section id="paket" className="py-28 bg-cream-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <span className="uppercase tracking-[4px] text-widuri-700 font-semibold">
            Paket Resmi Widuri
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Pilih Kebutuhan Kunjunganmu
          </h2>

          <p className="text-ink-600 mt-5 max-w-2xl mx-auto">
            Daftar harga &amp; syarat resmi langsung dari pengelola Widuri.
            Pilih kategori acara di bawah untuk lihat paket, fasilitas, dan
            ketentuannya.
          </p>
        </div>

        <div className="flex justify-center flex-wrap gap-3 mt-14">
          {eventCategories.map((cat) => {
            const Icon = icons[cat.id];
            const isActive = cat.id === activeId;
            const catStyle = accentStyles[cat.accent];
            return (
              <button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full font-semibold transition ${
                  isActive
                    ? `bg-gradient-to-r ${catStyle.gradient} text-white shadow-md shadow-ink-900/10`
                    : "bg-white text-ink-700 hover:bg-cream-200 border border-cream-300"
                }`}
              >
                <Icon size={18} />
                {cat.name}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="mt-14 grid lg:grid-cols-5 gap-10 items-center">
              <div className="lg:col-span-2 rounded-3xl overflow-hidden h-64 lg:h-80">
                <img
                  src={active.image}
                  alt={active.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-3">
                <span
                  className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full ${style.badgeSoft}`}
                >
                  {active.tagline}
                </span>
                <h3 className="text-3xl font-bold mt-4">{active.name}</h3>
                <p className="text-ink-600 mt-3 leading-7">{active.description}</p>
                <p className={`mt-4 font-display font-bold text-lg ${style.textAccent}`}>
                  {active.priceNote}
                </p>
              </div>
            </div>

            {active.campingPlans ? (
              <CampingSection category={active} />
            ) : (
              <FeaturePlanGrid category={active} />
            )}

            <TermsPanel category={active} />
            <ContactRow category={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
