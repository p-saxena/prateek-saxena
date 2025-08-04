FROM node:20

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

CMD npx wait-on http://petstore-api:8080/api/v3/openapi.json && npm test
