FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# ⭐ สร้าง Prisma Client ใน container
RUN npx prisma generate

# compile TypeScript → dist
RUN npm run build

EXPOSE 3000
CMD ["npm","start"]
