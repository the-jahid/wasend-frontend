import { Icon } from "@/components/icon";
import { useCases } from "@/lib/site";

export function UseCaseCards() {
  return (
    <ul className="use-cases">
      {useCases.map(({ icon, title, text }) => (
        <li key={title}>
          <Icon name={icon} className="size-6" />
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
