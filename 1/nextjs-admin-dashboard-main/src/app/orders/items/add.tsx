"use client";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Page() {
  
  const [items, setItems] = useState<string[]>([""]);

  const addField = () => {
    setItems((prev) => [...prev, ""]);
  };

  const updateField = (index: number, value: string) => {
    setItems((prev) => {
      const newItems = [...prev];
      newItems[index] = value;
      return newItems;
    });
  };

  const deleteField = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Items Management</h1>

          <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>اختر خيار</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>الخيار 1</DropdownMenuItem>
        <DropdownMenuItem>الخيار 2</DropdownMenuItem>
        <DropdownMenuItem>الخيار 3</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <input
              type="text"
              value={item}
              onChange={(e) => updateField(index, e.target.value)}
              placeholder={`item ${index + 1}`}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" /> 
              <button onClick={() => deleteField(index)}
             className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg shadow hover:bg-red-700 focus:ring-2 focus:ring-red-400">delete</button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
      <button onClick={addField} className="px-5 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow hover:bg-green-700 focus:ring-2 focus:ring-green-400"> Add + </button>
      <button className="px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 focus:ring-2 focus:ring-blue-400" > Save </button>
      </div>

    </div>
  );
}
