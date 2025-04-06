import Image from "next/image";
import Link from "next/link";
import type { Tool } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

interface ToolTableProps {
  tools: Tool[];
}

export function ToolTable({ tools }: ToolTableProps) {
  // Generate a random pastel color for each tool
  const getRandomPastelColor = (seed: string) => {
    // Use the tool name as a seed to generate consistent colors
    const hash = seed.split("").reduce((acc, char) => {
      return char.charCodeAt(0) + ((acc << 5) - acc);
    }, 0);

    // Generate pastel colors (higher lightness)
    const h = hash % 360;
    return `hsl(${h}, 70%, 92%)`;
  };

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200">
      <div className="overflow-x-auto">
        <table className="w-full min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Tool
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Description
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Pricing
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                For
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Links
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tools.map((tool) => {
              const bgColor = getRandomPastelColor(tool.name);

              return (
                <tr
                  key={tool.name}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 relative">
                        <div
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: bgColor }}
                        ></div>
                        <Image
                          className="h-10 w-10 rounded-full relative z-10 p-1"
                          src={
                            tool.logo || "/placeholder.svg?height=40&width=40"
                          }
                          alt={tool.name}
                          width={40}
                          height={40}
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {tool.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-md">
                      {tool.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      {tool.freePlan && (
                        <Badge
                          variant="outline"
                          className="bg-green-50 text-green-700 border-green-200 mb-1"
                        >
                          Free Plan
                        </Badge>
                      )}
                      {tool.priceStartsAt ? (
                        <span className="text-sm text-gray-500">
                          From ${tool.priceStartsAt}/mo
                        </span>
                      ) : (
                        <span className="text-sm text-gray-500">
                          Contact for pricing
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col space-y-1">
                      {tool.startUps && (
                        <Badge
                          variant="outline"
                          className="bg-blue-50 text-blue-700 border-blue-200"
                        >
                          Startups
                        </Badge>
                      )}
                      {tool.scaleUps && (
                        <Badge
                          variant="outline"
                          className="bg-purple-50 text-purple-700 border-purple-200"
                        >
                          ScaleUps
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer dofollow"
                        className="text-gray-600 hover:text-gray-900 transition-colors"
                      >
                        <ExternalLink size={20} />
                      </Link>
                      {tool.github && (
                        <Link
                          href={tool.github}
                          target="_blank"
                          rel="noopener noreferrer dofollow"
                          className="text-gray-600 hover:text-gray-900 transition-colors"
                        >
                          <Github size={20} />
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
