import Link from "next/link";
import type { Category } from "@/lib/types";

interface CategoryNavProps {
  categories: Category[];
}

export function CategoryNav({ categories }: CategoryNavProps) {
  return (
    <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 overflow-x-auto">
        <nav className="flex space-x-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`#${category.slug}`}
              className="whitespace-nowrap text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline transition-colors"
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
