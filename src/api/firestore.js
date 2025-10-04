// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
    getFirestore, collection, getDocs, getDoc, addDoc,
    updateDoc, deleteDoc, doc, query, orderBy, limit, startAfter, where
} from 'firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.REACT_APP_FIREBASE_APP_ID,
    measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const col = collection(db, 'filamentos');

// CRUD + paginación
export async function getPage({ pageSize=12, last=null, material=null, search='', sortBy='pesoRestante', dir='desc' }) {
  const constraints = [];
  if (material) constraints.push(where('tipo', '==', material));
  constraints.push(orderBy(sortBy, dir));
  if (last) constraints.push(startAfter(last));
  constraints.push(limit(pageSize));

  const q = query(col, ...constraints);
  const snap = await getDocs(q);

  const docs = snap.docs;
  const items = docs.map(d => ({ id: d.id, ...d.data() }))
    // búsqueda simple client-side (nombre/marca contiene texto)
    .filter(x => (search
      ? ((x.nombre || '').toLowerCase().includes(search.toLowerCase())
        || (x.marca || '').toLowerCase().includes(search.toLowerCase()))
      : true
    ));

  const cursor = docs.length ? docs[docs.length - 1] : null;
  const hasMore = docs.length === pageSize; // si trajo menos que el límite, no hay más

  return { items, cursor, hasMore };
}

export async function getById(id) { const d = await getDoc(doc(db, 'filamentos', id)); return d.exists() ? ({ id: d.id, ...d.data() }) : null; }
export async function createItem(data) { const d = await addDoc(col, data); return d.id; }
export async function updateItem(id, data) { await updateDoc(doc(db, 'filamentos', id), data); }
export async function removeItem(id) { await deleteDoc(doc(db, 'filamentos', id)); }

