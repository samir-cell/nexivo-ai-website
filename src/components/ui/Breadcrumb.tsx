import { Link } from "react-router-dom";

type BreadcrumbProps = {
  current: string;
};

/** Visual breadcrumb that matches the BreadcrumbList structured data. */
export function Breadcrumb({ current }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <li>
          <Link to="/" className="rounded-sm transition-colors hover:text-ink">
            Home
          </Link>
        </li>
        <li aria-hidden="true" className="text-muted/50">
          /
        </li>
        <li aria-current="page" className="font-medium text-ink">
          {current}
        </li>
      </ol>
    </nav>
  );
}
