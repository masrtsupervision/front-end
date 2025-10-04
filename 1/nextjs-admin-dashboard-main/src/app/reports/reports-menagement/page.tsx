import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";

export const metadata: Metadata = {
  title: "Report Menagement page",
};
export default function Employees() {
   
    return (
        <>
      < Breadcrumb pageName="Report Managememnt" />
        </>
    );
}