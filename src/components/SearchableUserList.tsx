import { useState, useMemo } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const users: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "Admin" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "User" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "User" },
  { id: 4, name: "David", email: "david@gmail.com", role: "user" },
];

export default function SearchableUserList() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredText = useMemo(() => {
    return users.filter((user) =>
      //  user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      // user.role.toLowerCase().includes(searchTerm.toLowerCase())

      [user.name, user.role]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm]);

  return (
    <>
      <h1>Search term</h1>
      <input
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search by name or role..."
      />

      {filteredText.length === 0 ? (
        <p>No user found.</p>
      ) : (
        <ul>
          {filteredText.map((user) => {
            return (
              
                <li key={user.id}>
                  {user.name} - {user.role}
                </li>
              
            );
          })}
        </ul>
      )}
    </>
  );
}
