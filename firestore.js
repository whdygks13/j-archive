import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {getFirestore,collection,getDocsFromServer} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
const firebaseConfig = {
      apiKey: "AIzaSyDiUd6pIvY5SWZ2mF-Fm9kOKZK23HYuMN0",
      authDomain: "j-archive-450f8.firebaseapp.com",
      projectId: "j-archive-450f8",
      storageBucket: "j-archive-450f8.firebasestorage.app",
      messagingSenderId: "1046153076684",
      appId: "1:1046153076684:web:d5a27541d4b4e75febc769",
      measurementId: "G-81LYQ062E1"
    };
const db=getFirestore(initializeApp(firebaseConfig));
export async function readCollection(code){
 if(!['a','e','b','f','o'].includes(code))throw Error('Unknown category');
 const snapshot=await getDocsFromServer(collection(db,'archive_'+code));
 return snapshot.docs.map(doc=>[doc.id,doc.data()]);
}
