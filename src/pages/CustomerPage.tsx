import { useMemo, useState } from "react";

let defaultCustomers = [
    {
        id: 1,
        company: "株式会社サンプル",
        person: "山田 太郎",
        status: "商談中",
    },
    {
        id: 2,
        company: "ABC不動産",
        person: "佐藤 花子",
        status: "成約",
    },
    {
        id: 3,
        company: "テック株式会社",
        person: "鈴木 一郎",
        status: "見積中",
    },
];

export default function CustomerPage() {

    const [searchText, setSearchText] = useState("");

    const [statusFilter, setStatusFilter] = useState("すべて");

    const [customers, setCustomers] = useState(defaultCustomers);

    const filteredCustomers = useMemo(() => {

        return customers.filter((customer) => {

            const matchCompany =
                customer.company.includes(searchText);

            const matchStatus =
                statusFilter === "すべて" ||
                customer.status === statusFilter;

            return matchCompany && matchStatus;

        });

    }, [customers, searchText, statusFilter]);

    function addCustomer() {
        const newCustomer = {
            id: customers.length + 1,
            company: "新規顧客",
            person: "担当者",
            status: "商談中",
        };
        setCustomers([...customers, newCustomer]);
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        顧客管理
                    </h1>

                    <p className="text-gray-500 mt-1">
                        顧客情報の管理を行います
                    </p>
                </div>

                <button
                    className="
                        bg-blue-500
                        hover:bg-blue-600
                        text-white
                        px-5
                        py-3
                        rounded-xl
                        transition
                        shadow
                    "
                    onClick={addCustomer}
                >
                    ＋ 顧客追加
                </button>
            </div>

            {/* Search */}
            <div
                className="
                    bg-white
                    p-4
                    rounded-2xl
                    shadow-sm
                    border
                    border-gray-200
                "
            >
                <div className="flex gap-4">
                    <input
                        type="text"
                        placeholder="会社名で検索"
                        value={searchText}
                        onChange={(e) =>
                            setSearchText(
                                e.target.value
                            )
                        }
                        className="
                            flex-1
                            border
                            border-gray-300
                            rounded-xl
                            px-4
                            py-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(e.target.value)
                        }
                        className="
                            border
                            border-gray-300
                            rounded-xl
                            px-4
                            py-3
                            outline-none
                        "
                    >
                        <option>すべて</option>
                        <option>商談中</option>
                        <option>成約</option>
                        <option>見積中</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div
                className="
                    bg-white
                    rounded-2xl
                    shadow-sm
                    border
                    border-gray-200
                    overflow-hidden
                "
            >
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr className="text-left">
                            <th className="p-4 font-semibold">
                                会社名
                            </th>

                            <th className="p-4 font-semibold">
                                担当者
                            </th>

                            <th className="p-4 font-semibold">
                                状態
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredCustomers && filteredCustomers.length > 0 ? filteredCustomers.map((customer) => (
                            <tr
                                key={customer.id}
                                className="
                                    border-t
                                    border-gray-100
                                    hover:bg-gray-50
                                    transition
                                "
                            >
                                <td className="p-4">
                                    {customer.company}
                                </td>

                                <td className="p-4">
                                    {customer.person}
                                </td>

                                <td className="p-4">
                                    <span
                                        className="
                                            bg-blue-100
                                            text-blue-700
                                            px-3
                                            py-1
                                            rounded-full
                                            text-sm
                                            font-medium
                                        "
                                    >
                                        {customer.status}
                                    </span>
                                </td>
                            </tr>
                        )) :
                            <tr>
                                <td
                                    colSpan={3}
                                    className="p-4 text-center text-gray-500"
                                >
                                    顧客が見つかりません。
                                </td>
                            </tr>
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
}