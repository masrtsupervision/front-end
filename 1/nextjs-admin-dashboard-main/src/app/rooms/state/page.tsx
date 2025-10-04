import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";

export const metadata: Metadata = {
  title: "State page",
};
export default function Employees() {
   
    return (
        <>
      < Breadcrumb pageName="Room status" />
        </>
    );
}