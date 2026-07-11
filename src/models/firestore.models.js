import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    setDoc,
    updateDoc,
    deleteDoc,
    query,
    where
} from "firebase/firestore";
import { db } from "../data/firebase.data.js";

// Lee todos los documentos de una colección
export async function readDocuments(collectionName) {
    const colRef = collection(db, collectionName);
    const snapshot = await getDocs(colRef);

    return snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data()
    }));
}

// Lee un documento por id
export async function readDocument(collectionName, id) {
    const docRef = doc(db, collectionName, id);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
        return null;
    }

    return {
        id: snapshot.id,
        ...snapshot.data()
    };
}

// Crea un documento con id autogenerado
export async function createDocument(collectionName, data) {
    const colRef = collection(db, collectionName);
    const docRef = await addDoc(colRef, data);

    return {
        id: docRef.id,
        ...data
    };
}

// Crea o reemplaza un documento con id específico
export async function setDocument(collectionName, id, data) {
    const docRef = doc(db, collectionName, id);
    await setDoc(docRef, data);

    return {
        id,
        ...data
    };
}

// Actualiza campos de un documento existente
export async function updateDocument(collectionName, id, data) {
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, data);

    return {
        id,
        ...data
    };
}

// Elimina un documento
export async function deleteDocument(collectionName, id) {
    const docRef = doc(db, collectionName, id);
    return await deleteDoc(docRef);

    //return { id };
}

// Consulta documentos por status
export async function queryDocumentsByStatus(collectionName, status) {
    const colRef = collection(db, collectionName);
    const q = query(colRef, where("status", "==", status));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data()
    }));
}