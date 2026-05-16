import { Link } from "react-router-dom";

type HeaderProps = {
    title: string;
    onMenuClick?: () => void;
};

export default function Header({ title, onMenuClick }: HeaderProps) {
    return (
        <header
            className="
        h-16
        bg-white
        border-b
        border-gray-200
        flex
        items-center
        justify-between
        px-6
        shadow-sm
      "
        >
            {/* Left */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="
            text-gray-700
            hover:bg-gray-100
            p-2
            rounded-lg
            transition
          "
                >
                    ☰
                </button>

                <h1 className="text-xl font-bold text-gray-800">
                    <Link
                        to="/"
                        className="
                min-w-max
                p-3
                rounded-lg
                hover:bg-gray-200
            "
                    >
                        {title}
                    </Link>
                </h1>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                <button
                    className="
            relative
            p-2
            hover:bg-gray-100
            rounded-lg
            transition
          "
                >
                    🔔
                </button>

                <div
                    className="
            w-10
            h-10
            rounded-full
            bg-blue-500
            flex
            items-center
            justify-center
            text-white
            font-bold
          "
                >
                    K
                </div>
            </div>
        </header>
    );
}