import { Router } from "express";
import { UserRoutes } from "../app/module/user/user.routs";
import { BoardRoutes } from "../app/module/board/board.routs";

const router = Router();

const moduleRoutes = [
  {
    path: "/users",
    route: UserRoutes,
  },
  {
    path: "/",
    route: BoardRoutes,
  },
  {
    path: "/elementMetadata",
    route: BoardRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
