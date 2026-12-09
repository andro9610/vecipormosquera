import { useState, type ReactNode } from "react";
import { MaterialIcon } from "../../../fragments/materialIcon/MaterialIcon";

type CollapsibleSectionProps = {
  title: string;
  icon: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  icon,
  defaultOpen = true,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = `tools-section-${slugify(title)}`;

  return (
    <section className="border-b border-base-content/10 pb-6 last:border-b-0 last:pb-0">
      <button
        type="button"
        className="group flex w-full items-center justify-between gap-3 py-2 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((current) => !current)}>
        <span className="flex items-center gap-2">
          <MaterialIcon icon={icon} className="text-xl text-primary" />
          <span className="text-xl font-semibold transition-colors duration-200 group-hover:text-primary md:text-2xl">
            {title}
          </span>
        </span>
        <MaterialIcon
          icon="expand_more"
          className={`text-xl text-primary transition-transform duration-300${isOpen ? " rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={contentId}
        className={`grid w-full transition-[grid-template-rows] duration-300 ease-out${
          isOpen ? " grid-rows-[1fr]" : " grid-rows-[0fr]"
        }`}>
        <div className="overflow-hidden">
          <div className="space-y-4 pt-4">{children}</div>
        </div>
      </div>
    </section>
  );
};
