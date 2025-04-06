import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import Link from "next/link";
import { CategoryHeader } from "@/components/category-header";
import { Banner } from "@/components/banner";
import { CategoryNav } from "@/components/category-nav";
import { ToolTable } from "@/components/tool-table";
import { Footer } from "@/components/footer";
import type { DirectoryData } from "@/lib/types";

export default function Home() {
  // Read and parse the YAML file
  const filePath = path.join(process.cwd(), "src/data", "directory.yaml");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const data = yaml.load(fileContents) as DirectoryData;

  // Sort categories if needed
  const sortedCategories = [...data.categories].sort(
    (a, b) =>
      (a.order || Number.POSITIVE_INFINITY) -
      (b.order || Number.POSITIVE_INFINITY)
  );

  return (
    <main className="min-h-screen bg-white">
      <Banner />

      <CategoryNav categories={sortedCategories} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {sortedCategories.map((category) => {
          // Filter tools for this category and sort them
          const categoryTools = data.tools
            .filter((tool) => tool.category === category.name)
            .sort(
              (a, b) =>
                (a.order || Number.POSITIVE_INFINITY) -
                (b.order || Number.POSITIVE_INFINITY)
            );

          return (
            <section
              key={category.slug}
              id={category.slug}
              className="mb-20 scroll-mt-16"
            >
              <div className="flex items-center justify-between mb-4">
                <CategoryHeader
                  name={category.name}
                  description={category.description}
                />
                <Link
                  href={`/category/${category.slug}`}
                  className="text-sm text-gray-600 hover:text-gray-900 hover:underline"
                >
                  View all {category.name} tools →
                </Link>
              </div>

              <div className="mt-8">
                <ToolTable tools={categoryTools} />
              </div>
            </section>
          );
        })}
      </div>

      <Footer />
    </main>
  );
}
