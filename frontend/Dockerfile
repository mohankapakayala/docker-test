FROM node:alpine3.22

WORKDIR /app

COPY package.json .

RUN npm install



COPY . .

RUN npm run build

EXPOSE 3000

ENV env=production

CMD [ "npm","start" ]