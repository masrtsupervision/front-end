"use client";

import { useState } from "react";

export default function FormElementsPage() {
  const [showModel, setShowModel] = useState(false);

  return (
    <>      
<div className="flex">

           <div className="flex my-5 mr-5">
        <button onClick={() => setShowModel(true)} className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"> Add Lost & Found </button>

      {/* المودال */}
      {showModel && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50" >
          <form
            action="http://127.0.0.1:8000/api/losts"
            method="POST"
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-3xl" >
            <input
              name="description"
              type="text"
              placeholder="Description"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"  />
            <input
              name="room_number"
              type="text"
              placeholder="Room Number"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="floor"
              type="text"
              placeholder="Floor Number"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="location"
              type="text"
              placeholder="location"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="name"
              type="text"
              placeholder="name"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="date"
              type="text"
              placeholder="Date"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="lost_status"
              type="text"
              placeholder="lost_status"
              className="w-full mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full py-2 mb-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setShowModel(false)}
              className="w-full py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
            >
              Cancel
            </button>
          </form>
        </div> )}
         </div>
        
           <div className="flex my-5">  
        <button onClick={() => setShowModel(true)} className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"> Add Report </button>
      {/* المودال */}
      {showModel && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50" >
          <form
            action="http://127.0.0.1:8000/api/a"
            method="POST"
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-3xl" >
            <input
              name="desc"
              type="text"
              placeholder="Description"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"  />
            <input
              name="room_number"
              type="text"
              placeholder="Room Number"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="floor_number"
              type="text"
              placeholder="Floor Number"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="employee_name"
              type="text"
              placeholder="Employee Name"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="count"
              type="text"
              placeholder="Count"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="date"
              type="text"
              placeholder="Date"
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="status"
              type="text"
              placeholder="Status"
              className="w-full mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full py-2 mb-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setShowModel(false)}
              className="w-full py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
            >
              Cancel
            </button>
          </form>
        </div> )}
         </div>
         
         
         </div>

    </>


  );
}
