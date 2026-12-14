FROM node:24.12.0 

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . . 

EXPOSE 5011 

CMD ["node","index.js"]