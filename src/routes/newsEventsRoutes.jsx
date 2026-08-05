import { Route, Navigate } from "react-router-dom";

import NewsEvents from "../pages/NewsEvents";
import NewsList from "../components/news-and-events/news/NewsList";
import Announcements from "../components/news-and-events/news/Announcements";
import Conferences from "../components/news-and-events/events/Conferences";
import Workshops from "../components/news-and-events/events/Workshops";
import EventCalendar from "../components/news-and-events/events/EventCalendar";
import NewsArchive from "../components/news-and-events/news/NewsArchive";
import NewsDetails from "../components/news-and-events/news/NewsDetails";
import EventDetails from "../components/news-and-events/events/EventDetails";

const newsEventsRoutes = (
  <Route path="/news-events" element={<NewsEvents />}>
    <Route index element={<Navigate to="latest-news" replace />} />
    <Route path="latest-news" element={<NewsList />} />
    <Route path="announcements" element={<Announcements />} />
    <Route path="conferences" element={<Conferences />} />
    <Route path="workshops" element={<Workshops />} />
    <Route path="events-calendar" element={<EventCalendar />} />
    <Route path="news-archive" element={<NewsArchive />} />
    <Route path="news/:id" element={<NewsDetails />} />
    <Route path="events/:id" element={<EventDetails />} />
  </Route>
);

export default newsEventsRoutes;