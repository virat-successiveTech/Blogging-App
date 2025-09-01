import { POST_ADDED } from "./pubsub";
import { pubsub } from "./pubsub";
 // 👈 cast to any

const POSTS: any[] = [];

export const resolvers = {
  Query: {
    posts: () => POSTS,
  },
  Mutation: {
    createPost: (_: any, { title, content }: { title: string; content: string }) => {
      const newPost = {
        id: String(POSTS.length + 1),
        title,
        content,
        createdAt: new Date().toISOString(),
      };
      POSTS.push(newPost);
      pubsub.publish(POST_ADDED, { postAdded: newPost });
      return newPost;
    },
  },
  Subscription: {
    postAdded: {
      subscribe: () => (pubsub as any).asyncIterableIterator(POST_ADDED), // 👈 TS-safe
    },
  },
};
