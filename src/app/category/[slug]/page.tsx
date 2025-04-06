import { Footer } from "@/components/footer";
import { ToolTable } from "@/components/tool-table";
import { Button } from "@/components/ui/button";
import { DirectoryData } from "@/lib/types";
import fs from "fs";
import yaml from "js-yaml";
import { ArrowLeft, Github } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import path from "path";

// Generate static params for all categories
export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), "src/data", "directory.yaml");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const data = yaml.load(fileContents) as DirectoryData;

  return data.categories.map((category) => ({
    slug: category.slug,
  }));
}

// Generate metadata for each category page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const filePath = path.join(process.cwd(), "src/data", "directory.yaml");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const data = yaml.load(fileContents) as DirectoryData;

  const { slug } = await params;

  const category = data.categories.find((cat) => cat.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${category.name} Software Tools | Sales Software Directory`,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Read and parse the YAML file
  const filePath = path.join(process.cwd(), "src/data", "directory.yaml");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const data = yaml.load(fileContents) as DirectoryData;

  const { slug } = await params;

  // Find the category
  const category = data.categories.find((cat) => cat.slug === slug);

  // If category doesn't exist, return 404
  if (!category) {
    notFound();
  }

  // Filter tools for this category and sort them
  const categoryTools = data.tools
    .filter((tool) => tool.category === category.name)
    .sort((a, b) => (a.order || Infinity) - (b.order || Infinity));

  return (
    <main className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <Link href="/" className="mb-4 md:mb-0">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft size={16} />
                Back to Directory
              </Button>
            </Link>

            <Link
              href="https://github.com/yourusername/sales-software-directory"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="flex items-center gap-2 bg-black hover:bg-gray-800 text-white">
                <Github size={18} />
                Submit a tool on GitHub
              </Button>
            </Link>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            {category.name} Tools
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mb-8">
            {category.description}
          </p>

          <p className="text-gray-600 max-w-3xl">
            This is part of our Sales Software Directory, a curated collection
            of revenue tools for startups and scaleups. We focus on the next
            generation of tools, not enterprise market leaders.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Available {category.name} Tools
          </h2>
          <ToolTable tools={categoryTools} />
        </div>

        <div className="bg-gray-50 rounded-lg p-6 border">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            About the Sales Software Directory
          </h2>
          <p className="text-gray-600 mb-4">
            Our directory contains revenue tools for startups and scaleups,
            focusing on the next generation of tools rather than enterprise
            market leaders.
          </p>
          <p className="text-gray-600 mb-4">
            This list represents a subjective collection of tools that we
            believe startups and scale ups should be aware of when choosing
            software for revenue teams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Link href="/">
              <Button variant="outline">View Full Directory</Button>
            </Link>
            <Link
              href="https://github.com/yourusername/sales-software-directory"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="flex items-center gap-2">
                <Github size={16} />
                Contribute on GitHub
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
