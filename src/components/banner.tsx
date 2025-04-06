import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

export function Banner() {
  return (
    <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
          Revenue & Sales Software Directory
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mb-8">
          A curated collection of revenue tools for startups and scaleups. This
          directory focuses on the next generation of tools, not enterprise
          market leaders.
        </p>
        <p className="text-gray-600 max-w-3xl mb-8">
          This is a subjective list of tools that we believe startups and
          scaleups should consider when choosing software for their revenue
          teams.
        </p>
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
    </div>
  );
}
