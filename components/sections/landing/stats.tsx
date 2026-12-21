import {
  Stack,
  UsersThree,
  GlobeHemisphereEast,
  Flag,
} from "@phosphor-icons/react/ssr";
import { STATS } from "./data";

const icons = [Stack, UsersThree, GlobeHemisphereEast, Flag];

export function LandingStats() {
  return (
    <div className="branch-stats">
      <dl>
        {STATS.map(({ label, value }, index) => {
          const Icon = icons[index];
          return (
            <div key={label}>
              <dt>
                {label}
                <Icon weight="duotone" aria-hidden />
              </dt>
              <dd>{value}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
