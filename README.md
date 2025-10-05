# Desafio: Gerador de Saudações (Microsserviços com Docker Compose)

Este projeto demonstra a orquestração de uma aplicação de três camadas (Frontend + 2 Microsserviços de Backend) utilizando **Docker** e **Docker Compose**. O objetivo foi criar e publicar imagens customizadas no Docker Hub e orquestrá-las para comunicação interna via Proxy Reverso (NGINX).

---

## 🚀 Sobre o Projeto

A aplicação consiste em uma página web simples ("Gerador de Saudações") que obtém dados de dois microsserviços em Node.js:
1. **MS Saudações:** Sorteia uma saudação aleatória.
2. **MS Pessoas:** Sorteia um nome de pessoa aleatório.

O Frontend (NGINX) é configurado como um **Proxy Reverso** para rotear as requisições do navegador para os microsserviços corretos dentro da rede Docker.
![Captura de tela 2025-10-05 180747](https://github.com/user-attachments/assets/3c17b7ec-4b1e-4e2b-9655-3855f9646cb8)
![Captura de tela 2025-10-05 180824](https://github.com/user-attachments/assets/32a4616f-2bd2-4175-ba28-756d44468518)
![sitegeradordesaudacao](https://github.com/user-attachments/assets/ffb66581-5248-41bd-8ea1-822a491c93b7)

### Estrutura da Aplicação

| Serviço | Tecnologia | Porta Interna (Contêiner) | Imagem Publicada (Docker Hub) |
| :--- | :--- | :--- | :--- |
| **site-gerador** (Frontend) | NGINX | 80 | `jessicaapbueno/site-gerador:latest` |
| **ms-saudacoes** | Node.js/Express | 80 | `jessicaapbueno/ms-saudacoes:latest` |
| **ms-pessoas** | Node.js/Express | 80 | `jessicaapbueno/ms-pessoas:latest` |

---

## 🛠️ Como Executar (Docker Compose)

### Pré-requisitos

Você precisa ter o **Docker Engine** e o **Docker Compose** instalados em sua máquina.

### Passos de Execução

1. **Clone o Repositório:**
   ```bash
   git clone git@github.com:JessicaApBueno/desafio-microsservicos-docker.git
   cd desafio-microsservicos-docker
   ```

2. Remova Imagens Locais (Para Forçar o Download):
Para garantir que o Docker baixe as imagens publicadas no Docker Hub (e não use cópias locais), execute:

```Bash

docker rmi jessicaapbueno/site-gerador:latest
docker rmi jessicaapbueno/ms-saudacoes:latest
docker rmi jessicaapbueno/ms-pessoas:latest
```
3. Suba os Serviços:
Execute o Docker Compose na raiz do projeto, onde está o arquivo docker-compose.yaml:

```Bash

docker compose up -d
```
O Docker fará o pull das três imagens do Docker Hub e criará a rede app-network.

4. Acesse a Aplicação:
Abra seu navegador e acesse:
```
http://localhost:8080
```

## 📂 Detalhes de Implementação
1. Dockerfiles (Node.js)
Os microsserviços foram implementados com a porta 80 no contêiner para simplificar o roteamento interno.

Dockerfile-ms-saudacoes (e ms-pessoas):

```Dockerfile

FROM node:16.15.1-alpine
WORKDIR /usr/src/app
COPY package.json .
RUN npm install
COPY . .
EXPOSE 80
CMD ["npm", "start"]
```
2. Configuração NGINX (Proxy Reverso)
O NGINX é o ponto central de comunicação. Ele redireciona as chamadas do frontend (/saudacao e /pessoa) para os contêineres de backend correspondentes.

default.conf

```Nginx

server {
    listen 80;

    # Proxy para MS Saudações: Encaminha /saudacao para o serviço ms-saudacoes
    location /saudacao {
        proxy_pass http://ms-saudacoes:80/;
    }

    # Proxy para MS Pessoas: Encaminha /pessoa para o serviço ms-pessoas
    location /pessoa {
        proxy_pass http://ms-pessoas:80/;
    }
    
    # Servir arquivos estáticos (HTML/CSS)
    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;
    }
}
```

3. Docker Compose
O arquivo define a rede app-network para comunicação interna e mapeia apenas a porta 80 do Frontend para a porta 8080 do host.

docker-compose.yaml

```YAML

version: '3.8'

services:
  ms-saudacoes:
    image: jessicaapbueno/ms-saudacoes:latest
    container_name: ms-saudacoes
    networks:
      - app-network
# (Restante do código...)
```


