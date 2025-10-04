import type { Metadata } from "next";

import { GlobeIcon } from "@/assets/icons";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import DatePickerOne from "@/components/FormElements/DatePicker/DatePickerOne";
import DatePickerTwo from "@/components/FormElements/DatePicker/DatePickerTwo";
import InputGroup from "@/components/FormElements/InputGroup";
import { TextAreaGroup } from "@/components/FormElements/InputGroup/text-area";
import MultiSelect from "@/components/FormElements/MultiSelect";
import { Checkbox } from "@/components/FormElements/checkbox";
import { RadioInput } from "@/components/FormElements/radio";
import { Select } from "@/components/FormElements/select";
import { Switch } from "@/components/FormElements/switch";
import { ShowcaseSection } from "@/components/Layouts/showcase-section";
import Counter from "./counter" ;
export const metadata: Metadata = {
  title: "Form Elements",
};

export default function FormElementsPage() {
  return (
    <>
      <Breadcrumb pageName="Lost & Found" />

      <div style={{width:"100%"}} className="grid ">

       <Counter />
       
          <div className="search  flex items-center gap-5">
          <input className="px-5 py-3" type="text" placeholder="Floor Number " />
          <input className="px-5 py-3" type="text" placeholder="Room Number" />
          <input className="px-5 py-3" type="date" placeholder="Date" />
         </div>


<div style={{width:"100%"}} className="relative my-5 shadow-md sm:rounded-lg w-100">
    <table style={{width:"100%"}} className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <caption className="p-5 text-lg font-semibold text-left rtl:text-right text-gray-900 bg-white dark:text-white dark:bg-gray-800">
            Lost Of Found
            <p className="mt-1 text-sm font-normal text-gray-500 dark:text-gray-400">Here Can you Show and Edit All of Losts and Reports</p>
        </caption>
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" className="px-6 py-3">#</th>
                <th scope="col" className="px-6 py-3">description</th>
                <th scope="col" className="px-6 py-3">floor</th>
                <th scope="col" className="px-6 py-3">Room</th>
                <th scope="col" className="px-6 py-3">Date</th>
                <th scope="col" className="px-6 py-3">Location</th>
                <th scope="col" className="px-6 py-3">Photo</th>
                <th scope="col" className="py-3">Employee Name</th>
                <th scope="col" className="px-6 py-3">status</th>
                <th scope="col" className="px-6 py-3">Action</th>
            </tr>
        </thead>
        <tbody>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">

            </tr>
        </tbody>
    </table>
</div>
        <table style={{width:"100%"}} className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 mt-25">
        <caption className="p-5 text-lg font-semibold text-left rtl:text-right text-gray-900 bg-white dark:text-white dark:bg-gray-800">
            Reports Lost & Found
            <p className="mt-1 text-sm font-normal text-gray-500 dark:text-gray-400">Here Can you Show and Edit All of Losts and Reports</p>
        </caption>
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" className="px-6 py-3">#</th>
                <th scope="col" className="px-6 py-3">description</th>
                <th scope="col" className="px-6 py-3">floor</th>
                <th scope="col" className="px-6 py-3">Room</th>
                <th scope="col" className="px-6 py-3">Date</th>
                <th scope="col" className="px-6 py-3">Location</th>
                <th scope="col" className="py-3">Employee Name</th>
                <th scope="col" className="px-6 py-3">status</th>
                <th scope="col" className="px-6 py-3">Action</th>
            </tr>
        </thead>
        <tbody>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">

            </tr>
        </tbody>
    </table>



      </div>
    </>
  );
}
