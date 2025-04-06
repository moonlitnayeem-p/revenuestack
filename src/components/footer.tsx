import Link from "next/link";
import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import { Github } from "lucide-react";
import type { Category, DirectoryData } from "@/lib/types";

export function Footer() {
  const currentYear = new Date().getFullYear();

  // Read and parse the YAML file
  let categories: Category[] = [];
  try {
    const filePath = path.join(process.cwd(), "src/data", "directory.yaml");
    const fileContents = fs.readFileSync(filePath, "utf8");
    const data = yaml.load(fileContents) as DirectoryData;
    categories = data.categories.sort(
      (a, b) =>
        (a.order || Number.POSITIVE_INFINITY) -
        (b.order || Number.POSITIVE_INFINITY)
    );
  } catch (error) {
    console.error("Error loading categories for footer:", error);
  }

  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Sales Software Directory
            </h3>
            <p className="text-gray-600 mb-4">
              A curated collection of modern sales tools for startups and
              scaleups.
            </p>
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              View Full Directory
            </Link>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Contribute
            </h3>
            <p className="text-gray-600 mb-4">
              This directory is open source. Help us improve it by adding new
              tools or updating existing ones.
            </p>
            <Link
              href="https://github.com/yourusername/sales-software-directory"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-gray-600 hover:text-gray-900"
            >
              <Github size={20} className="mr-2" />
              <span>Contribute on GitHub</span>
            </Link>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Categories
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="text-gray-600 hover:text-gray-900 hover:underline"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500">
            © {currentYear} pipe0. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
