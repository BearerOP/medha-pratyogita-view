"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { DataTable } from "@/components/data-table";
import { redirect } from "next/navigation";

export default function DashboardPage() {
    const { data: session, status } = useSession();
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (status === "unauthenticated") {
            redirect("/");
        }

        if (status === "authenticated") {
            fetchData();
        }
    }, [status]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await fetch("/api/data");

            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }

            const result = await response.json();
            setData(result.data || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    if (status === "loading" || loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <div className="text-center space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="text-gray-600">Loading data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                SakshamBitiya Data Viewer
                            </h1>
                            <p className="text-sm text-gray-500">Read-only access</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">
                                    {session?.user?.name}
                                </p>
                                <p className="text-xs text-gray-500">{session?.user?.email}</p>
                            </div>
                            <button
                                onClick={() => signOut({ callbackUrl: "/" })}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                {error ? (
                    <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                        <div className="flex items-center gap-2">
                            <svg
                                className="h-5 w-5 text-red-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            <p className="text-red-800 font-medium">Error: {error}</p>
                        </div>
                    </div>
                ) : (
                    <div className="rounded-lg bg-white p-6 shadow-sm border border-gray-200">
                        <div className="mb-6">
                            <h2 className="text-xl font-semibold text-gray-900">
                                Registration Records
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">
                                All data from SakshamBitiya table
                            </p>
                        </div>
                        <DataTable data={data} />
                    </div>
                )}
            </main>
        </div>
    );
}
