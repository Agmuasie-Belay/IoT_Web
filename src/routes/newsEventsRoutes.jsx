
import { Route } from "react-router-dom";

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
  <>
    <Route path="news-events" element={<NewsEvents />} />
    <Route path="news-events/latest-news" element={<NewsList />} />
    <Route path="news-events/announcements" element={<Announcements />} />
    <Route path="news-events/conferences" element={<Conferences />} />
    <Route path="news-events/workshops" element={<Workshops />} />
    <Route path="news-events/events-calendar" element={<EventCalendar />} />
    <Route path="news-events/news-archive" element={<NewsArchive />} />
    <Route path="news-events/news/:id" element={<NewsDetails />} />
    <Route path="news-events/events/:id" element={<EventDetails />} />
  </>
);

export default newsEventsRoutes;