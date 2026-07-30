import { Route } from "react-router-dom";

import NewsAndEvents from "../pages/news-and-event";


const commonRoutes = (

<Route
 path="news-and-events"
 element={<NewsAndEvents />}
/>

);


export default commonRoutes;