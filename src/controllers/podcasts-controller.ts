import {IncomingMessage, ServerResponse} from "http";

import { servicesListEpisodes } from '../services/list-episodes-services';
import { serviceFilterEpisodes } from "../services/filter-episodes-services";
import { ContentType } from "../utils/content-type";
import { PodcastTransferModel } from "../models/filter-podcast-model";

const DEFAULT_CONTENT = {"Content-Type": ContentType.JSON};

export const getListEpisodes = async (
   request: IncomingMessage,
   response: ServerResponse
  ) => {
    const content: PodcastTransferModel = await servicesListEpisodes();
    
  response.writeHead(content.statusCode, DEFAULT_CONTENT);
  response.write(JSON.stringify(content.body));
  response.end();
};

export const getFilterEpisodes = async (
  request: IncomingMessage,
  response: ServerResponse
 ) => {
  const content: PodcastTransferModel = await serviceFilterEpisodes(request.url);

  response.writeHead(content.statusCode, DEFAULT_CONTENT);
  response.write(JSON.stringify(content.body));
  response.end();
 };