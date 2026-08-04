import { Route } from "react-router-dom";

import NewsAndEvents from "../pages/news-and-event";
import NewsArticlePage from "../components/news_and_event/news";

const commonRoutes = (
  <>
    <Route path="news-and-events" element={<NewsAndEvents />} />
    <Route path="news-and-events/:slug" element={<NewsArticlePage />} />
  </>
);

export default commonRoutes;