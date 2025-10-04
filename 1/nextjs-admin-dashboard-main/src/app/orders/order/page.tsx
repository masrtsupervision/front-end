import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
export const metadata: Metadata = {
  title: "Form Elements",
};
export default function Employees() {
   
    return (
        <>
      < Breadcrumb pageName="Orders Management" />
      
     <Link className="font-medium" href="./items">  <button className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">Add items</button> </Link>
     <Link className="font-medium" href="./category">  <button className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">Add category</button> </Link>

        </>
    );
}