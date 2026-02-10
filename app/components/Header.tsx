import { userRole } from "../lib/mockRole";

interface HeaderProps {
    role: userRole;
}

export default function Header({ role }: HeaderProps) {
    const roleDisplay = role.charAt(0).toUpperCase() + role.slice(1);

    return (
        <header className="bg-gray-900 text-white px-6 py-4">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">My Application</h1>
                <div className = "text-sm">
                    Role: <span className="font-bold">{roleDisplay}</span>
                </div>
            </div>
        </header>
    );
}