import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";

export const metadata: Metadata = {
  title: "Cleaning page",
};
export default function Employees() {
   
    return (
        <>
      < Breadcrumb pageName="Cleaning Log" />
        </>
    );
}