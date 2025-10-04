"use client";
import React, { useState, useRef } from "react";

interface User {
  id: number;
  name: string;
  position: string;
  date:string;
  status: string;
}

export default function HolidayPage() {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Neil Sims", position: "4",      date: "2025/3/4" , status: "Online" },
    { id: 2, name: "Bonnie Green", position: "5",   date: "2025/3/4" , status: "Online" },
    { id: 3, name: "Bonnie Green", position: "5",   date: "2025/3/4" , status: "Online" },
    { id: 4, name: "Jese Leos", position: "2 ",     date: "2025/3/3" , status: "Offline" },
  ]);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Set<number>>(new Set());
  const [checkAll, setCheckAll] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);


  return (
    <div className=" my-6 bg-gray-100 dark:bg-gray-900 min-h-screen ">
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg bg-white dark:bg-gray-800">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-4 px-4 bg-white dark:bg-gray-900">

          {/* Action Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen((s) => !s)}
              className="inline-flex items-center text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 font-medium rounded-lg text-sm px-3 py-1.5 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700"
              type="button" > Action
              <svg className="w-2.5 h-2.5 ms-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6" >
             <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" /></svg>
            </button>

            {isDropdownOpen && (
              <div className="absolute z-10 mt-2 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700 dark:divide-gray-600">
                <ul className="py-1 text-sm text-gray-700 dark:text-gray-200">
                  <li>
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                      weekly Holiday 
                    </button>
                  </li>
                  <li>
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                      sick leave
                    </button>
                  </li>
                  <li>
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                       annual leave
                    </button>
                  </li>
                  <li>
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                       another
                    </button>
                  </li>
                </ul>
                <div className="py-1">
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">
                    expel 
                  </button>
                </div>
              </div> )}
          </div>

          {/* Search - UI only */}
          <div className="relative mt-2 md:mt-0">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-gray-500 dark:text-gray-400"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                />
              </svg>
            </div>

            <input
              type="text"
              placeholder="Search for users"
              className="block pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>
        </div>

        {/* Table */}
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 mt-4">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="p-4">
                <input
                  type="checkbox"
                  checked={checkAll}
                  onChange={(e) => {
                    setCheckAll(e.target.checked);
                    setCheckedIds(e.target.checked ? new Set(users.map(u => u.id)) : new Set());
                  }}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm dark:bg-gray-700 dark:border-gray-600"
                />
              </th>
              <th scope="col" className="px-6 py-3">Name</th>
              <th scope="col" className="px-6 py-3">Holidays</th>
              <th scope="col" className="px-6 py-3">Date</th>
              <th scope="col" className="px-6 py-3">Status</th>
              <th scope="col" className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
>
                <td className="w-4 p-4">
                  <input
                    type="checkbox"
                    checked={checkedIds.has(user.id)}
                    onChange={(e) => {
                      const newSet = new Set(checkedIds);
                      e.target.checked ? newSet.add(user.id) : newSet.delete(user.id);
                      setCheckedIds(newSet);
                    }}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm dark:bg-gray-700 dark:border-gray-600"
                  />
                </td>
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{user.name}</td>
                <td className="px-6 py-4">{user.position}</td>
                <td className="px-6 py-4">{user.date}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    {user.status}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button className="font-medium text-blue-600 dark:text-blue-500 hover:underline mr-2">Edit</button>
                  <button className="font-medium text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}