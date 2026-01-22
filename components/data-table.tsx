"use client";

import { useEffect, useState } from "react";

interface DataTableProps {
    data: any[];
}

// Helper function to check if a value is a URL
function isUrl(value: string): boolean {
    if (typeof value !== "string") return false;
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
}

export function DataTable({ data }: DataTableProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredData, setFilteredData] = useState(data);

    useEffect(() => {
        if (searchTerm === "") {
            setFilteredData(data);
        } else {
            const filtered = data.filter((row) =>
                Object.values(row).some((value) =>
                    String(value).toLowerCase().includes(searchTerm.toLowerCase())
                )
            );
            setFilteredData(filtered);
        }
    }, [searchTerm, data]);

    if (!data || data.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No data available</p>
            </div>
        );
    }

    const columns = Object.keys(data[0]);

    // Helper to render cell content
    const renderCellContent = (value: any) => {
        if (value === null || value === undefined) {
            return "-";
        }

        const stringValue = String(value);

        // Check if it's a URL
        if (isUrl(stringValue)) {
            return (
                <a
                    href={stringValue}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={stringValue}
                    className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 transition-colors"
                >
                    Visit Link
                    <svg
                        className="w-3 h-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                    </svg>
                </a>
            );
        }

        return stringValue;
    };

    return (
        <div className="space-y-4">
            {/* Search Bar */}
            <div className="flex items-center gap-2">
                <input
                    type="text"
                    placeholder="Search across all fields..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="text-sm text-gray-600">
                    Showing {filteredData.length} of {data.length} records
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column}
                                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-700"
                                >
                                    {column}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                        {filteredData.map((row, rowIndex) => (
                            <tr key={rowIndex} className="hover:bg-gray-50 transition-colors">
                                {columns.map((column) => (
                                    <td
                                        key={`${rowIndex}-${column}`}
                                        className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap"
                                    >
                                        {renderCellContent(row[column])}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {filteredData.length === 0 && searchTerm !== "" && (
                <div className="text-center py-8">
                    <p className="text-gray-500">No results found for "{searchTerm}"</p>
                </div>
            )}
        </div>
    );
}
