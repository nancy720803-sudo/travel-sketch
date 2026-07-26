import { createRouter, createWebHistory } from "vue-router";


import HomePage from "../pages/HomePage.vue";

import AddTripPage from "../pages/AddTripPage.vue";

import TripPage from "../pages/TripPage.vue";

import DayDetailPage from "../pages/DayDetailPage.vue";

import AddPlacePage from "../pages/AddPlacePage.vue";




const router = createRouter({

history:createWebHistory(),


routes:[



{
path:"/",
name:"home",
component:HomePage
},




{
path:"/add",
name:"add",
component:AddTripPage
},




{
path:"/trip/:id",
name:"trip",
component:TripPage,
props:true
},




{
path:"/trip/:tripId/day/:dayId",
name:"day-detail",
component:DayDetailPage,
props:true
},




{
path:"/trip/:tripId/day/:dayId/place/add",
name:"add-place",
component:AddPlacePage,
props:true
}



]

});




export default router;
