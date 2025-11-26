"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, LogOut, LayoutDashboard, UserCircle } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/properties", label: "Properties" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, loading, refetch } = useAuth();
    const [open, setOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'include',
            });

            // Refetch user to update state
            await refetch();

            // Redirect to home
            router.push('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const getUserInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <nav className="w-full border-b bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto flex items-center justify-between py-4 px-4">

                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
                    Wonre
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex gap-6 items-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`text-sm font-medium transition-colors ${pathname === link.href
                                ? "text-blue-600"
                                : "text-gray-600 hover:text-blue-600"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {/* Admin Link - Only visible to admins */}
                    {user?.role === 'admin' && (
                        <Link
                            href="/admin"
                            className={`text-sm font-medium transition-colors ${pathname.startsWith('/admin')
                                ? "text-red-600"
                                : "text-red-500 hover:text-red-600"
                                }`}
                        >
                            Admin
                        </Link>
                    )}

                    {/* User Menu or Login/Register */}
                    {loading ? (
                        <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse" />
                    ) : user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                                    <Avatar>
                                        <AvatarFallback className="bg-blue-600 text-white">
                                            {getUserInitials(user.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" className="w-56">
                                <div className="flex items-center justify-start gap-2 p-2">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">{user.name}</p>
                                        <p className="text-xs text-gray-500">{user.email}</p>
                                    </div>
                                </div>
                                <DropdownMenuSeparator />

                                <DropdownMenuItem asChild>
                                    <Link href="/dashboard" className="cursor-pointer">
                                        <LayoutDashboard className="mr-2 h-4 w-4" />
                                        Dashboard
                                    </Link>
                                </DropdownMenuItem>

                                <DropdownMenuItem asChild>
                                    <Link href="/dashboard/profile" className="cursor-pointer">
                                        <UserCircle className="mr-2 h-4 w-4" />
                                        Profile
                                    </Link>
                                </DropdownMenuItem>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    onClick={handleLogout}
                                    className="text-red-600 cursor-pointer"
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Logout
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <div className="flex gap-2">
                            <Link href="/auth/login">
                                <Button variant="outline" size="sm">
                                    Login
                                </Button>
                            </Link>
                            <Link href="/auth/register">
                                <Button size="sm">
                                    Sign Up
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon">
                            <Menu size={24} />
                        </Button>
                    </SheetTrigger>

                    <SheetContent side="left" className="w-[300px]">
                        <SheetHeader>
                            <SheetTitle>Menu</SheetTitle>
                        </SheetHeader>

                        <div className="mt-6 flex flex-col gap-4">
                            {/* User Info in Mobile */}
                            {user && (
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <Avatar>
                                        <AvatarFallback className="bg-blue-600 text-white">
                                            {getUserInitials(user.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex flex-col">
                                        <p className="text-sm font-medium">{user.name}</p>
                                        <p className="text-xs text-gray-500">{user.email}</p>
                                    </div>
                                </div>
                            )}

                            {/* Navigation Links */}
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className={`text-base font-medium px-2 py-1 rounded transition-colors ${pathname === link.href
                                        ? "text-blue-600 bg-blue-50"
                                        : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {/* Admin Link - Mobile */}
                            {user?.role === 'admin' && (
                                <Link
                                    href="/admin"
                                    onClick={() => setOpen(false)}
                                    className={`text-base font-medium px-2 py-1 rounded transition-colors ${pathname.startsWith('/admin')
                                        ? "text-red-600 bg-red-50"
                                        : "text-red-500 hover:text-red-600 hover:bg-red-50"
                                        }`}
                                >
                                    Admin Dashboard
                                </Link>
                            )}

                            <div className="border-t pt-4 mt-2">
                                {!user ? (
                                    <>
                                        <Link href="/auth/login" onClick={() => setOpen(false)}>
                                            <Button variant="outline" className="w-full mb-2">
                                                Login
                                            </Button>
                                        </Link>
                                        <Link href="/auth/register" onClick={() => setOpen(false)}>
                                            <Button className="w-full">
                                                Sign Up
                                            </Button>
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/dashboard"
                                            onClick={() => setOpen(false)}
                                            className="flex items-center gap-2 text-base font-medium px-2 py-2 rounded hover:bg-gray-50 transition-colors"
                                        >
                                            <LayoutDashboard size={18} />
                                            Dashboard
                                        </Link>
                                        <Link
                                            href="/dashboard/profile"
                                            onClick={() => setOpen(false)}
                                            className="flex items-center gap-2 text-base font-medium px-2 py-2 rounded hover:bg-gray-50 transition-colors"
                                        >
                                            <UserCircle size={18} />
                                            Profile
                                        </Link>
                                        <Button
                                            variant="destructive"
                                            className="w-full mt-2"
                                            onClick={() => {
                                                handleLogout();
                                                setOpen(false);
                                            }}
                                        >
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Logout
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </nav>
    );
}