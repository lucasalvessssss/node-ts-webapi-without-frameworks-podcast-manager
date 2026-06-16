import { IncomingMessage } from "http";
import { repositoryPodcasts } from "../repositories/podcasts-repository";
import { PodcastTransferModel } from "../models/filter-podcast-model";
import { StatusCode } from "../utils/status-code";

export const servicesListEpisodes = async(): Promise<PodcastTransferModel> => {
   let responseFormat: PodcastTransferModel = {
      statusCode: 0,
      body: [],
    }
  const data = await repositoryPodcasts();
  
    //Verificando se tem conteúdo
  responseFormat = {
    statusCode: data.length > 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
    body: data,
  }
  return responseFormat;
}