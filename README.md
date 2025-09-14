# Datasintesa API

Backend API untuk project **Test Dari Datasintesa** menggunakan **NestJS** dan **MongoDB**.  
API ini menyediakan fitur untuk upload CSV, fetch data untuk grafik/dashboard, dan menghapus data mentah.

---

## Table of Contents
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Technologies](#technologies)
- [License](#license)

---

## Installation

1. Clone repository:
```bash
git clone <repository-url>
cd <project-folder>
```

2. Install dependencies:
```bash
npm install
```

3. Buat file `.env` di root project dengan konfigurasi:

```env
MONGO_URI=mongodb://localhost:27017/datasintesa
FRONTEND_URL=http://localhost:3000
PORT=4000
```

---

## Running the Application

### Development
```bash
npm run start:dev
```

### Production
```bash
npm run build
npm run start:prod
```

Server akan berjalan di `http://localhost:<PORT>` sesuai konfigurasi `.env`.

---

## API Endpoints

### Upload CSV
- **URL:** `/raw/upload`
- **Method:** `POST`
- **Body:** Form-data, key: `files`, value: CSV file
- **Response:**
```json
{
  "statusCode": 201,
  "message": "CSV uploaded and data inserted successfully",
  "data": [ /* inserted documents */ ]
}
```

### Fetch Graph Data
- **URL:** `/raw/graph`
- **Method:** `GET`
- **Query Parameters:**
  - `enodebId` (optional)
  - `cellId` (optional)
  - `startDate` (optional, ISO string)
  - `endDate` (optional, ISO string)
- **Response:**
```json
{
  "statusCode": 200,
  "message": "Graph data fetched successfully",
  "response": {
    "total": 10,
    "data": [ /* array of graph data */ ]
  }
}
```

### Fetch Dashboard Statistics
- **URL:** `/raw/dashboard`
- **Method:** `GET`
- **Response:**
```json
{
  "statusCode": 200,
  "message": "Dashboard statistics fetched successfully",
  "data": { /* dashboard stats */ }
}
```

### Delete Raw Data
- **URL:** `/raw/delete`
- **Method:** `DELETE`
- **Query Parameters:**
  - `enodebId` (optional)
  - `cellId` (optional)
- **Response:**
```json
{
  "statusCode": 200,
  "message": "Raw data deleted successfully",
  "data": {
    "deletedCount": 5,
    "filter": { "enodebId": "123", "cellId": "456" }
  }
}
```

---

## Technologies

- [NestJS](https://nestjs.com/) - Framework backend  
- [MongoDB](https://www.mongodb.com/) - Database NoSQL  
- [Mongoose](https://mongoosejs.com/) - ODM MongoDB  
- [TypeScript](https://www.typescriptlang.org/) - Bahasa pemrograman  
- [csvtojson](https://www.npmjs.com/package/csvtojson) - Library untuk parsing CSV  

---

## License

MIT License © 2025
