import { gql } from "graphql-tag";

export const typeDefs = gql`
  type Post {
    # _id: ID!
    title: String!
    content: String!
    createdAt: String!
  }

  type Query {
    posts: [Post!]!
  }

  type Mutation {
    createPost(title: String!, content: String!): Post!
  }

  type Subscription {
    postAdded: Post!
  }
`;
