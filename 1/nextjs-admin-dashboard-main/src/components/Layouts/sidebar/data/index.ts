 import * as Icons from "../icons";

 export const NAV_DATA = [ {
   label: "MAIN MENU",
   items: [
      
 {    title: "Dashboard",
     icon: Icons.HomeIcon,
     url: "/",
     items: [ ], },

 {    title: "Room management",
     icon: Icons.RoomManagement,
     items: [
       { title:"Room Status" ,
       url: "/rooms/state", } ,

       {title:"Cleaning Log" ,
       url:"rooms/cleaning", } ], },

 {   title: "Daily Reports",
     icon: Icons.Calendar,
     items: [
       {title:"Daily Report" ,
       url:"/reports/daily-reports" } ,

       {title:"Reports Menagement" ,
       url:"reports/reports-menagement" } ], },

 {   title:"Tasks management" , icon: Icons.TasksBoard,
     items:[
       { title:"" , url:""} ,
       {title:"" , url:""}  ,
       {title:"" , url:""}       ]  } ,  
     
 {   title: "Employees ",
     url: "/employees",
     icon: Icons.User,
     items: [], },

 {   title: "Room Notes",
     url: "/notes",
     icon: Icons.Notes,
     items: [], },

      
{    title: "Lost & Found",
     icon: Icons.BoxIcon,
     items: [
       { title: "Lost & Found",
       url: "/forms/form-elements", },
          
       { title: "Received Lost & Found",
       url: "/forms/form-layout", }, ], },


 {   title: "Orders", icon: Icons.Table,
     items: [ 
     {title:"Orders Management" , url: "/orders/order"} ,
     {title:"Orders" , url: "",}      ], },

 {   title: "Budget & store", icon: Icons.Consumption,
     items: [
       { title:"Linens" , url:"" } ,
       { title:"Out Of Orders" , url:"" },
       { title:"Consumption" , url:""} ],},
      
 {   title:"Laundry " , icon: Icons.Laundry,
     items:[
       { title:"Reports" , url:"/laundry"} ,
       {title:"Laundry manegement " , url:""}  ,
       {title:"Laundry Consumption" , url:""}       ]  } ,

 {   title:"Restaurant" , icon: Icons.RestaurantCleaning,
     items:[
       { title:"" , url:""} ,
       {title:"" , url:""}  ,
       {title:"" , url:""}       ]  } ,

 {   title:"Training" , icon: Icons.TrainingGuidance,
       items : [
         {title:"Courses" , url:""} ,
         {title:"Cleaning Guide" , url:""  } ] } ,

 {   title:"Reports & Statistics" , icon: Icons.ReportsStatistics,
       items : [
         {title:"Courses" , url:""} ,
         {title:"Courses" , url:""} ,
         {title:"Cleaning Guide" , url:""  } ] } ,

 {   title: "floors Management", icon: Icons.FloorsRooms,
      url:"/floors-and-rooms" ,
     items: [ ] },

 {   title:"Settings" , icon: Icons.Settings,
       items : [
         {title:"Courses" , url:""} ,
         {title:"Cleaning Guide" , url:""  } ] }       ],}, ]

//   {
//     label: "OTHERS",
//     items: [
//       {
//         title: "Charts",
//         icon: Icons.PieChart,
//         items: [
//           {
//             title: "Basic Chart",
//             url: "/charts/basic-chart",
//           },
//         ],
//       },
//       {
//         title: "UI Elements",
//         icon: Icons.RoomManagement,
//         items: [
//           {
//             title: "Alerts",
//             url: "/ui-elements/alerts",
//           },
//           {
//             title: "Buttons",
//             url: "/ui-elements/buttons",
//           },
//         ],
//       },
//       {
//         title: "Authentication",
//         icon: Icons.Authentication,
//         items: [
//           {
//             title: "Sign In",
//             url: "/auth/sign-in",
//           },
//         ],
//       },
//     ],
//   },
// ];
