import { Link } from "@tanstack/react-router";

import { CAMPAIGN_UNTIL, formatKr, type Service } from "@/lib/salon";

export function ServiceRow({ service }: { service: Service }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 border-b border-border py-3.5">
      <div className="min-w-0">
        <p className="text-[15px] leading-snug break-words">{service.name}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {service.min} min
          {service.was !== undefined && (
            <span className="text-brand"> · Kampanjpris till {CAMPAIGN_UNTIL}</span>
          )}
        </p>
      </div>
      <div className="flex shrink-0 items-baseline gap-4 sm:gap-6">
        <p className="text-right text-[15px] tabular-nums">
          {service.was !== undefined && (
            <span className="mr-2 text-xs text-muted-foreground line-through">
              {formatKr(service.was)}
            </span>
          )}
          {service.price === undefined ? (
            <span className="text-xs text-muted-foreground">Kostnadsfri</span>
          ) : (
            <span className={service.was !== undefined ? "font-medium text-brand" : ""}>
              {service.from && <span className="text-xs text-muted-foreground">från </span>}
              {formatKr(service.price)}
            </span>
          )}
        </p>
        <Link
          to="/boka"
          search={{ tjanst: service.name }}
          aria-label={`Boka ${service.name}`}
          className="text-[11px] uppercase tracking-[0.18em] underline decoration-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
        >
          Boka
        </Link>
      </div>
    </li>
  );
}
