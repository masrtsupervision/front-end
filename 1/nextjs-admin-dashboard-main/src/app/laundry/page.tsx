import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";

export const metadata: Metadata = {
  title: "Form Elements",
};
export default function Employees() {
   
    return (
        <>
      < Breadcrumb pageName="Employees Managememnt" />

      

        </>
    );
}