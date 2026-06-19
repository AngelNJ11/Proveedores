# ProveedorList

MVP mínimo para gestionar proveedores de una empresa.

## Stack

- React + Vite
- Firebase Firestore
- Vercel (deploy)

## Configuración Firebase (5 min)

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com)
2. Agrega una app Web y copia las credenciales
3. En Firestore, crea una base de datos (modo prueba)
4. Copia `.env.example` a `.env` y pega tus credenciales:

```bash
cp .env.example .env
```

5. Reglas de Firestore para el MVP (solo desarrollo):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /proveedores/{id} {
      allow read, write: if true;
    }
  }
}
```

## Desarrollo local

```bash
npm install
npm run dev
```

## Deploy en Vercel

1. Sube el repo a GitHub
2. Importa en [vercel.com](https://vercel.com)
3. Agrega las variables `VITE_FIREBASE_*` en Settings → Environment Variables
4. Deploy

## Funcionalidades

- Landing simple
- Crear proveedor
- Listar proveedores
- Cambiar estado (activo/inactivo)
- Eliminar proveedor
