import React, { Component } from  'react';
import { createBrowserRouter } from "react-router";
import About from '../Pages/About/About';
import BookDetails from '../Pages/BookDetails/BookDetails';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import ReadList from '../Pages/Readlist/ReadList';
import Root from '../Pages/Root/Root';


// const Routes = () =>{
//     return(
//         <div>

//         </div>
//     );
// };
// export default Routes;

export const router = createBrowserRouter([
    {
      path: "/",
      Component:Root,
      errorElement:ErrorPage,
      children:[
        {
            index:true,
            loader:() => fetch('booksData.json'),
            path:'/',
            Component:Home
        },
        {
          path:'/about',
          Component:About
        },
        {
          path:'readList',
          Component:ReadList,
          loader:() => fetch('booksData.json')
        },
        {
          path:'/bookDetails/:id',
          Component:BookDetails,
          loader:() => fetch('booksData.json')
        }
      ]
    },
]);