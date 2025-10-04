import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
// import Add from "./add" ;

export const metadata: Metadata = {
  title: "Form Elements",
};
export default function Employees() {
   
    return (
        <>
      < Breadcrumb pageName="Add Classify" />
      <p>Here you Can add items</p> 
      <Link className="font-medium" href="./order"><button>Go Back</button></Link>
      {/* <Add/> */}

        </>
    );
}