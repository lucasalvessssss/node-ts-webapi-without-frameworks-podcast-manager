# Nome do Aplicativo
Podcast Menager

### Descrição
Um app ao estilo netfliz, aonde possa centralizar diferentes podcasts
separados por categoria
### Domíno 
Podcasts feitos em vídeo

### Features
- Listas os podcasts em sessões de categorias
  - {Saúde, fitness, mentalidade, humor}
- Filtrar episódios por nome de podcast

## Como

#### Feature:
- Listas os podcasts em sessões de categorias;

### Como vou implementar:
  Vou retornar em uma api rest o nome do podcast, nome do episodio,
  imagem de capa, link, category


  ```js
  {
    podcastName: "flow",
    episode: "CBUM - Flow #319",
    videoId: "pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCeNGQeHGq3EN9VBoh7CCsKQU0L4Q",
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
    categores: ["saúde","bodybuilder"]
  }

  ```
