import type { TrailStatus } from "@/types/sanity";

interface TrailStatusProps {
  trailStatus: TrailStatus | null | undefined;
}

interface TrailConfig {
  key: keyof Pick<TrailStatus, "green" | "blue" | "red" | "black">;
  commentKey: keyof Pick<
    TrailStatus,
    "greenComment" | "blueComment" | "redComment" | "blackComment"
  >;
  label: string;
  difficulty: string;
  openBg: string;
  openBorder: string;
  openText: string;
  closedBg: string;
  closedBorder: string;
  dotColor: string;
}

const trailConfigs: TrailConfig[] = [
  {
    key: "green",
    commentKey: "greenComment",
    label: "Grønn",
    difficulty: "Nybegynner",
    openBg: "bg-trail-green/10",
    openBorder: "border-trail-green",
    openText: "text-trail-green",
    closedBg: "bg-gray-100",
    closedBorder: "border-gray-300",
    dotColor: "bg-trail-green",
  },
  {
    key: "blue",
    commentKey: "blueComment",
    label: "Blå",
    difficulty: "Middels",
    openBg: "bg-trail-blue/10",
    openBorder: "border-trail-blue",
    openText: "text-trail-blue",
    closedBg: "bg-gray-100",
    closedBorder: "border-gray-300",
    dotColor: "bg-trail-blue",
  },
  {
    key: "red",
    commentKey: "redComment",
    label: "Rød",
    difficulty: "Vanskelig",
    openBg: "bg-trail-red/10",
    openBorder: "border-trail-red",
    openText: "text-trail-red",
    closedBg: "bg-gray-100",
    closedBorder: "border-gray-300",
    dotColor: "bg-trail-red",
  },
  {
    key: "black",
    commentKey: "blackComment",
    label: "Svart",
    difficulty: "Ekspert",
    openBg: "bg-trail-black/10",
    openBorder: "border-trail-black",
    openText: "text-trail-black",
    closedBg: "bg-gray-100",
    closedBorder: "border-gray-300",
    dotColor: "bg-trail-black",
  },
];

export function TrailStatusDisplay({ trailStatus }: TrailStatusProps) {
  if (!trailStatus) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="font-display text-3xl sm:text-4xl font-700 uppercase tracking-widest mb-6">
          Løypestatus
        </h2>
        <p className="text-surface-dark/60">Ingen statusdata tilgjengelig.</p>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="font-display text-3xl sm:text-4xl font-700 uppercase tracking-widest mb-2">
        Løypestatus
      </h2>
      <p className="text-surface-dark/60 mb-8 text-sm">
        Oppdateres manuelt av parken. Sjekk alltid før du kjører.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {trailConfigs.map((config) => {
          const isOpen = trailStatus[config.key] === true;
          const comment = trailStatus[config.commentKey];

          return (
            <div
              key={config.key}
              className={`border-2 rounded-none p-5 transition-colors ${
                isOpen
                  ? `${config.openBg} ${config.openBorder}`
                  : `${config.closedBg} ${config.closedBorder}`
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`w-4 h-4 rounded-full flex-shrink-0 ${
                    isOpen ? config.dotColor : "bg-gray-400"
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p
                    className={`font-display text-lg font-700 uppercase tracking-wide leading-none ${
                      isOpen ? config.openText : "text-gray-500"
                    }`}
                  >
                    {config.label}
                  </p>
                  <p className="text-xs text-surface-dark/50 mt-0.5">
                    {config.difficulty}
                  </p>
                </div>
              </div>

              <div
                className={`font-display text-sm font-600 uppercase tracking-wider mb-2 ${
                  isOpen ? config.openText : "text-gray-400"
                }`}
              >
                {isOpen ? "Åpen" : "Stengt"}
              </div>

              {comment && (
                <p className="text-sm text-surface-dark/70 leading-snug">
                  {comment}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
