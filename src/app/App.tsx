"use client";
import { ReactNode } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { usePathname } from "next/navigation";
import LoginContainer from "./login/components/LoginContainer";

interface AppProps {
    children: ReactNode;
}

export default function App({ children }: AppProps) {
    const path = usePathname();

    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            {
                path === "/login" ? <div>
                    {children}
                </div> :
                    <>
                        <div className="flex">
                            {/* Sidebar */}
                            <div className="w-64 h-screen fixed top-0 left-0 z-10 bg-background dark:bg-primary">
                                <Sidebar />
                            </div>

                            {/* Main Content */}
                            <div className="flex-1 ps-64 min-h-screen">
                                {/* Navbar */}
                                <div className="bg-background text-foreground fixed top-0 left-64 right-0 h-[8vh] z-10 shadow">
                                    <Navbar />
                                </div>

                                {/* Page Content */}
                                <div className="pt-[8vh] min-h-[100vh] px-4 bg-primary dark:bg-background">
                                    {children}
                                </div>
                            </div>
                        </div>
                    </>
            }
            <Toaster />
        </ThemeProvider>
    );
}
