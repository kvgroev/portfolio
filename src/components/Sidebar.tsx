import { Link } from "react-router-dom";

type SidebarProps = {
    isOpen: boolean;
};

export default function Sidebar({
    isOpen,
}: SidebarProps) {
    return (
        <aside
            className={`
        min-h-screen
        bg-gray-900
        text-white
        transition-all
        duration-300
        overflow-hidden
        ${isOpen ? "w-64" : "w-0"}
      `}
        >
            <div className="p-4">
                <nav className="flex flex-col gap-2">
                    <Link
                        to="/customers"
                        className="
                min-w-max
                p-3
                rounded-lg
                hover:bg-gray-800
            "
                    >
                        顧客管理
                    </Link>
                </nav>
            </div>
        </aside>
    );
}