FROM node:24.12.0 

WORKDIR /app

COPY package*.json ./

RUN npm ci
RUN npm install -g nodemon
COPY . . 

EXPOSE 5011 

CMD ["nodemon","index.js"]