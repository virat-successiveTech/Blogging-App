  // src/index.ts
  import dotenv from "dotenv";
  dotenv.config();

  import express from "express";
  import mongoose from "mongoose";
  import cookieParser from "cookie-parser";
  import cors from "cors";
  import helmet from "helmet";
  import morgan from "morgan";
  import rateLimit from "express-rate-limit";
  import xss from "xss-clean";

  import { env } from "./Services/env";
  import { allRoutes } from "./Routes/allRoutes";
  import { notFound, errorHandler } from "./Middlewares/errorHandler";

  // ✅ GraphQL imports
  import { ApolloServer } from "@apollo/server";
  import { expressMiddleware } from "@as-integrations/express4";
  import { makeExecutableSchema } from "@graphql-tools/schema";
  import { typeDefs } from "./graphql/schema";
  import { resolvers } from "./graphql/resolver";
  import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
  import { ApolloServerPluginLandingPageLocalDefault } from "@apollo/server/plugin/landingPage/default";

  // ✅ Subscriptions
  import { WebSocketServer } from "ws";
  import { useServer } from "graphql-ws/use/ws"; 
  import http from "http";

  // ---------------------------

  const app = express();

  // security & parsers
  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
  app.use(morgan("dev"));
  app.use(express.json({ limit: "1mb" }));
  app.use(cookieParser());
  app.use(xss());

  // basic rate limit
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

  // health
  app.get("/health", (_req, res) => res.json({ ok: true }));

  // routes
  app.use("/api", allRoutes);

  
  app.use(errorHandler);

  // ---------------------------
  // GraphQL setup
  (async () => {
    await mongoose.connect(env.MONGO_URI);
    console.log("✅ Mongo connected");

    const httpServer = http.createServer(app);

    // schema
    const schema = makeExecutableSchema({ typeDefs, resolvers });

    // Apollo Server
    const server = new ApolloServer({ schema,
      plugins:[
        ApolloServerPluginDrainHttpServer({ httpServer }),
        ApolloServerPluginLandingPageLocalDefault({ embed:true })]
     });
    await server.start();

    app.use(
      "/graphql",
      cors(),
      express.json(),
      expressMiddleware(server, {
        context: async () => ({}),
      })
    );

    // WebSocket Server for Subscriptions
    const wsServer = new WebSocketServer({
      server: httpServer,
      path: "/graphql",
    });

    useServer({ schema }, wsServer);

    httpServer.listen(env.PORT, () =>
      console.log(`🚀 API + GraphQL ready at http://localhost:${env.PORT}/graphql`)
    );
  })();
