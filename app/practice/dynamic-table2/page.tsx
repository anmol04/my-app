import React from "react";
import { DynamicTable, Column } from "./DynamicTable";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  active: boolean;
};

const users: User[] = [
  { id: 1, name: "Anmol", email: "anmol@mail.com", role: "Admin", active: true },
  { id: 2, name: "Ravi", email: "ravi@mail.com", role: "User", active: false },
];

const columns: Column<User>[] = [
  { key: "id", header: "ID" },
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
  { key: "role", header: "Role" },
  {
    key: "active",
    header: "Status",
    render: (row) => (
      <>
      <span
        className={`px-2 py-1 rounded text-xs font-medium ${
          row.active
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {row.active ? "Active" : "Inactive"}
      </span>
      {/* <input type="checkbox" className={`${row.active ? 'accent-green-700' : 'accent-red-700'}`} checked={row.active}  /> */}
      </>
    ),
  },
];

export default function UsersTable() {
  return (
    <div className="p-6 bg-white">
      <DynamicTable columns={columns} data={users} />
    </div>
  );
}
