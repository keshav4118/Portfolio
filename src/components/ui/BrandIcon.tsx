"use client";

import {
  siPython, siDjango, siFastapi, siCelery, siPydantic,
  siSqlalchemy, siPytest, siPostgresql, siRedis, siPandas,
  siNumpy, siMysql, siLanggraph, siLangchain, siOllama,
  siHuggingface, siDocker, siJenkins, siGithubactions, siLinux,
  siSonarqubeserver, siTrivy, siOwasp, siReact, siNextdotjs,
  siTypescript, siAngular, siTailwindcss, siCypress, siK6,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";

// A namespace lookup ships the entire icon catalogue to every visitor.
const icons: Partial<Record<string, SimpleIcon>> = {
  siPython, siDjango, siFastapi, siCelery, siPydantic,
  siSqlalchemy, siPytest, siPostgresql, siRedis, siPandas,
  siNumpy, siMysql, siLanggraph, siLangchain, siOllama,
  siHuggingface, siDocker, siJenkins, siGithubactions, siLinux,
  siSonarqubeserver, siTrivy, siOwasp, siReact, siNextdotjs,
  siTypescript, siAngular, siTailwindcss, siCypress, siK6,
};

/** simple-icons exports each icon as `si<PascalSlug>`. */
function lookup(slug?: string): SimpleIcon | undefined {
  if (!slug) return undefined;
  const key = `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}`;
  return icons[key];
}

/**
 * Renders the official brand mark when simple-icons has one, and a monogram
 * tile otherwise (AWS, Azure, Playwright and friends are not distributed).
 */
export default function BrandIcon({
  slug,
  name,
  className = "h-5 w-5",
}: {
  slug?: string;
  name: string;
  className?: string;
}) {
  const icon = lookup(slug);

  if (icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        role="img"
        aria-hidden="true"
        className={className}
        fill="currentColor"
      >
        <path d={icon.path} />
      </svg>
    );
  }

  const monogram = name
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={`${className} inline-flex items-center justify-center rounded-[5px] border border-current/30 font-display text-[9px] font-bold leading-none tracking-tight`}
    >
      {monogram}
    </span>
  );
}
