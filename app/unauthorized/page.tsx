import Link from "next/link";

export default function UnauthorizedPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 p-4">
            <div className="w-full max-w-md space-y-8 text-center">
                <div className="space-y-4">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
                        <svg
                            className="h-10 w-10 text-red-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                            />
                        </svg>
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        Access Denied
                    </h1>
                    <p className="text-lg text-gray-600">
                        Your email address is not authorized to access this application.
                    </p>
                </div>

                <div className="rounded-2xl bg-white p-8 shadow-xl">
                    <div className="space-y-4">
                        <p className="text-sm text-gray-700">
                            Only specific email addresses have been granted access to view
                            this data. If you believe you should have access, please contact
                            the system administrator.
                        </p>

                        <Link
                            href="/"
                            className="inline-block w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                        >
                            Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
