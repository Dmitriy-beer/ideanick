import { initTRPC } from "@trpc/server";

const ideas = [
  {
    nick: "cool-idea-nick",
    name: "Idea 1",
    discription: "Description of idea1",
  },
  {
    nick: "cool-idea-nick",
    name: "Idea 2",
    discription: "Description of idea2",
  },
  {
    nick: "cool-idea-nick",
    name: "Idea 3",
    discription: "Description of idea3",
  },
  {
    nick: "cool-idea-nick",
    name: "Idea 4",
    discription: "Description of idea4",
  },
  {
    nick: "cool-idea-nick",
    name: "Idea 5",
    discription: "Description of idea5",
  },
];
const trcp = initTRPC.create();
export const trpcRouter = trcp.router({
  getIdeas: trcp.procedure.query(() => {
    return { ideas };
  }),
});
export type TrpcRouter = typeof trpcRouter;
