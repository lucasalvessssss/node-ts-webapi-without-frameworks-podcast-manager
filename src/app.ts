 import * as http from "http";
 import {getFilterEpisodes, getListEpisodes} from "./controllers/podcasts-controller";
 import { Routes } from "./routes/routes";
 import { HttpMethods } from "./utils/http-methodes";
 
 
 
 export const app = async (
  request: http.IncomingMessage,
  response: http.ServerResponse) => {
  //queryString
  //http://localhost:3636/api/episode?p=flow
  const [baseUrl, queryString] = request.url?.split("?") ?? ["", ""];
  console.log(baseUrl, queryString);

  //listar podcasts
  if(request.method === HttpMethods.GET && baseUrl === Routes.LIST_EPISODES) {
   await  getListEpisodes(request, response);
  }
  if(request.method === HttpMethods.GET && baseUrl === Routes.EPISODE) {
   await getFilterEpisodes(request, response);
  }
 }