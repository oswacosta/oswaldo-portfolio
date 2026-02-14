// @ts-nocheck
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  "projectId": "studio-7575700569-826a4",
  "appId": "1:563341606030:web:4d49584e00a6f86221dddf",
  "apiKey": "AIzaSyCFy8zwO7IfJIAeI7-h44x7NnCozGCiYyE",
  "authDomain": "studio-7575700569-826a4.firebaseapp.com",
  "measurementId": "G-X6XJ3L5ME3",
  "messagingSenderId": "563341606030"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { app, analytics, firebaseConfig };
