# 🎙️ Podcast Manager

Um aplicativo inspirado na experiência da Netflix para centralizar e organizar podcasts em vídeo por categorias, permitindo navegação simples e busca por programas específicos.

## 📖 Sobre o Projeto

O **Podcast Manager** é uma API REST desenvolvida em Node.js e TypeScript que disponibiliza uma coleção de podcasts em vídeo organizados por categorias.

O objetivo é fornecer uma estrutura simples para consumo por aplicações web ou mobile, permitindo listar episódios e realizar filtros por nome do podcast.

## 🚀 Funcionalidades

* 📂 Listagem de podcasts organizados por categorias.
* 🔍 Filtro de episódios por nome do podcast.
* 🎥 Exibição de informações do episódio:

  * Nome do podcast
  * Nome do episódio
  * Thumbnail/Capa
  * Link do vídeo
  * Categorias

### Categorias Disponíveis

* Saúde
* Fitness
* Mentalidade
* Humor

---

## 🛠️ Tecnologias Utilizadas

* Node.js
* TypeScript
* HTTP Module (Node.js)
* REST API

---

## 📁 Estrutura do Projeto

```text
src/
├── controllers/
│   └── podcasts-controller.ts
│
├── routes/
│   └── routes.ts
│
├── utils/
│   └── http-methodes.ts
│
├── app.ts
│
└── server.ts
```

---

## 📡 Endpoints

### Listar todos os episódios

```http
GET /api/list
```

#### Resposta

```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg",
    "link": "https://www.youtube.com/watch?v=pQSuQmUfS30",
    "categories": ["saúde", "bodybuilder"]
  }
]
```

---

### Filtrar episódios por podcast

```http
GET /api/episode?p=flow
```

#### Parâmetros

| Parâmetro | Tipo   | Descrição       |
| --------- | ------ | --------------- |
| p         | string | Nome do podcast |

#### Exemplo

```http
GET /api/episode?p=flow
```

#### Resposta

```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg",
    "link": "https://www.youtube.com/watch?v=pQSuQmUfS30",
    "categories": ["saúde", "bodybuilder"]
  }
]
```

---

## ⚙️ Como Executar o Projeto

### 1. Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/podcast-manager.git
```

### 2. Entrar na Pasta

```bash
cd podcast-manager
```

### 3. Instalar Dependências

```bash
npm install
```

### 4. Executar em Desenvolvimento

```bash
npm run start:dev
```

ou

```bash
ts-node src/server.ts
```

### 5. Acessar a API

```text
http://localhost:3636
```

---

## 💻 Exemplo da Implementação das Rotas

```typescript
export const app = async (
 request: http.IncomingMessage,
 response: http.ServerResponse
) => {

 const [baseUrl, queryString] =
 request.url?.split("?") ?? ["", ""];

 if (
   request.method === HttpMethods.GET &&
   baseUrl === Routes.LIST_EPISODES
 ) {
   await getListEpisodes(request, response);
 }

 if (
   request.method === HttpMethods.GET &&
   baseUrl === Routes.EPISODE
 ) {
   await getFilterEpisodes(request, response);
 }
}
```

---

## 📦 Modelo de Dados

```typescript
{
  podcastName: "flow",
  episode: "CBUM - Flow #319",
  videoId: "pQSuQmUfS30",
  cover: "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg",
  link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
  categories: ["saúde", "bodybuilder"]
}
```

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com foco em aprendizado de:

* Criação de APIs REST com Node.js
* TypeScript
* Organização em camadas (Controllers, Routes e Utils)
* Manipulação de Query Parameters
* Estruturação de dados para aplicações de streaming de conteúdo

---

## 📄 Licença

Este projeto está sob a licença MIT.

---

Desenvolvido com ❤️ para estudo e prática de APIs REST utilizando Node.js e TypeScript.
