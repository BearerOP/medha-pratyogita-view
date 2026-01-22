import { auth } from "@/auth";
import { LoginButton } from "@/components/login-button";
import { redirect } from "next/navigation";

export default async function Page() {
    const session = await auth();

    // If user is already logged in, redirect to dashboard
    if (session?.user) {
        redirect("/dashboard");
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
            <div className="w-full max-w-md space-y-8 text-center">
                <div className="space-y-3">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900">
                        SakshamBitiya Data Viewer
                    </h1>
                    <p className="text-lg text-gray-600">
                        View-only access to registration data
                    </p>
                </div>

                <div className="rounded-2xl bg-white p-8 shadow-xl">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-gray-900">
                                Sign in to continue
                            </h2>
                            <p className="text-sm text-gray-500">
                                Access is restricted to authorized email addresses only
                            </p>
                        </div>

                        <LoginButton />

                        <div className="pt-4 border-t border-gray-200">
                            <p className="text-xs text-gray-500">
                                If you don't have access, please contact the administrator
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}