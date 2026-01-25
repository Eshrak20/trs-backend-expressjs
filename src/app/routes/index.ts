import { Router } from "express";
import { UserRoutes } from "../modules/user/user.route";
import { AuthRoutes } from "../modules/auth/auth.route";
import { HomeMiniAboutRoutes } from "../modules/HomeMiniAbout/HomeMiniAbout.route";
import { NewsRoutes } from "../modules/News/news.route";
import { FormSubmissionRoutes } from "../modules/FormSubmission/formSubmission.route";
import { SettingsRoutes } from "../modules/Settings/settings.route";
import { OurLocationRoutes } from "../modules/OurLocation/ourLocation.route";
import { OurPartnerRoutes } from "../modules/OurPartner/ourPartner.route";
import { AboutRoutes } from "../modules/About/about.route";

export const router = Router();

const moduleRoutes = [
  {
    path: "/auth",
    route: AuthRoutes,
  },
  {
    path: "/user",
    route: UserRoutes,
  },
  {
    path: "/homeMiniAbout",
    route: HomeMiniAboutRoutes,
  },
  {
    path: "/news",
    route: NewsRoutes,
  },
  {
    path: "/formSubmission",
    route: FormSubmissionRoutes,
  },
  {
    path: "/setting",
    route: SettingsRoutes,
  },
  {
    path: "/ourLocation",
    route: OurLocationRoutes,
  },
  {
    path: "/ourPartner",
    route: OurPartnerRoutes,
  },
  {
    path: "/about",
    route: AboutRoutes,
  },
  
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});
