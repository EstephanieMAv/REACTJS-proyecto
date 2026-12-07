import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebase/config.js";

const productsRef = collection(db, "products");
/*
Todas las funciones van a utilizar esta coleccion.
Se hace global y todas las usan en vez de definirlas varias veces
Creamos la refencia a la coleccion: en este caso se llama "products"
*/
export const getProducts = async () => {
  try {
    //Esto no nos da el objeto producto directo,
    //sino un tipo especial de firestore. Como una "foto" de lo
    //que hay al momento, mas otras cosas. Es un "QuerySnapshot"
    const snapshot = await getDocs(productsRef);

    const productsFormat = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return productsFormat;
  } catch (error) {
    console.log("Error al traer productos", error);
    throw error;
  }
};

//Traer productos por ID

//Funcion que solo pide un dato
export const getProductById = async (id) => {
  try {
    //Creamos la referencia al documento
    const productRef = doc(productsRef, id);
    //Traemos el documento
    const snapshot = await getDoc(productRef);

    //Verificamos si existe
    if (snapshot.exists()) {
      const product = { id: snapshot.id, ...snapshot.data() };
      console.log("Doc:", product);
      return product;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error al traer producto por ID:", error);
    throw error;
  }
};

// ALTA DE PRODUCTO
export const createProduct = async (productData) => {
  try {
    const docRef = await addDoc(productsRef, productData);
    return docRef.id;
  } catch (error) {
    console.error("Error al crear producto: ", error);
    throw error;
  }
};
