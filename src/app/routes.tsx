import { createBrowserRouter } from "react-router";
import {
  AcademicPage,
  ContactPage,
  GalleryPage,
  HerStoryPage,
  HomePage,
  HonoursPage,
  NotFoundPage,
  PersonalLifePage,
  ResearchPage,
  ReviewsPage,
  SiteLayout,
} from "./site";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "her-story", Component: HerStoryPage },
      { path: "academic-journey", Component: AcademicPage },
      { path: "research", Component: ResearchPage },
      { path: "honours-and-awards", Component: HonoursPage },
      { path: "personal-life", Component: PersonalLifePage },
      { path: "gallery", Component: GalleryPage },
      { path: "reviews-and-tributes", Component: ReviewsPage },
      { path: "contact", Component: ContactPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
