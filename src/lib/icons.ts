import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faApple } from "@fortawesome/free-brands-svg-icons";
import {
  faBullseye,
  faDollarSign,
  faFilm,
  faGasPump,
  faReceipt,
  faStore,
} from "@fortawesome/free-solid-svg-icons";

const ICON_BY_NAME: Record<string, IconDefinition> = {
  apple: faApple,
  money: faDollarSign,
  store: faStore,
  target: faBullseye,
  film: faFilm,
  gas: faGasPump,
};

export function getIcon(name: string): IconDefinition {
  return ICON_BY_NAME[name] ?? faReceipt;
}

export function getIconBackground(seed: string): string {
  const hash = seed.split("").reduce((total, char) => total + char.charCodeAt(0), 0);
  const hue = hash % 360;
  return `hsl(${hue} 24% 24%)`;
}
