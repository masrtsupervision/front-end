import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import Holiday from "./holiday"
import Counter from './counter'
export const metadata: Metadata = {
  title: "Form Elements",
};
export default function Employees() {
   
    return (
        <>
      < Breadcrumb pageName="Employees Managememnt" />
      <Counter/>
 <div style={{width:"100%"}} className="relative shadow-md sm:rounded-lg w-100">
   <table style={{width:"100%"}} className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
      <caption className="p-5 text-lg font-semibold text-left rtl:text-right text-gray-900 bg-white dark:text-white dark:bg-gray-800">
            Employees 
            <p className="mt-1 text-sm font-normal text-gray-500 dark:text-gray-400">Here Can you Show and Edit All Date Employees</p>
        </caption>
        <div className="m-3">
            <span className="px-3 ">Total number of Employees :</span> <span>1 </span>
        </div>
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" className="px-6 py-3">#</th>
                <th scope="col" className="px-6 py-3">Name</th>
                <th scope="col" className="px-6 py-3">floor</th>
                <th scope="col" className="px-6 py-3">nationality</th>
                <th scope="col" className="px-6 py-3" >phone</th>
                <th scope="col" className="px-20 py-3">Action</th>
            </tr>
        </thead>
        <tbody>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
             <td className="px-6 py-3">1</td>
             <td className="px-6 py-3">Mohammad Saleh</td>
             <td className="px-6 py-3">4</td>
             <td className="px-6 py-3">Yemen</td>
             <td className="px-6 py-3">0545692545</td>
             <td className="px-6 py-4">
                 <button className="font-medium text-blue-600 dark:text-blue-500 hover:underline mr-2">Edit</button>
                 <button className="font-medium text-red-600 hover:underline" style={{padding:"0 10px"}}>Delete</button>
                 <button className="font-medium text-red-600 hover:underline" style={{color:"green"}}>Show</button>
                 <button className="font-medium text-red-600 hover:underline" style={{color:"#4895EF" , paddingLeft:"10px"}}>Add Assets</button>

                </td>
            </tr>
        </tbody>
    </table>
 </div>
 
 
 <Holiday/>


        </>
    );
}