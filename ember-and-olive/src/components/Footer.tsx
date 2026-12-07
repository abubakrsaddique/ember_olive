import { MapPin, Phone, Mail } from "lucide-react";
import { restaurant } from "@/content/restaurant";

export function Footer() {
  return (
    <footer className="bg-dark text-dark-foreground">
      <div className="mx-auto grid max-w-300 gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl">{restaurant.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-70">
            {restaurant.tagline}.
          </p>
        </div>

        <div className="space-y-4 text-sm">
          <p className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-accent" />
            {restaurant.address}
          </p>
          <p className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-accent" />
            {restaurant.phone}
          </p>
          <p className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-accent" />
            {restaurant.email}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Navigate
          </p>
          <ul className="mt-4 space-y-2 text-sm opacity-80">
            {restaurant.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs opacity-60">
        © {new Date().getFullYear()} TritiumTech Solutions. All rights reserved.
      </div>
    </footer>
  );
}
