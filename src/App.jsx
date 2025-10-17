import { collection, getDocs, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "./config/firebase";
import ContactCard from "./components/ContactCard";
import AddandUpdateContact from "./components/AddandUpdateContact";
import Navbar from "./components/Navbar";
import { IoMdSearch } from "react-icons/io";
import { FaCirclePlus } from "react-icons/fa6";
import { useState, useEffect } from "react";
import useDisclouse from "./useDisclouse";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NotFoundContact from "./components/NotFoundContact";


function App() {
  const [contacts, setContacts] = useState([]);
  const {isOpen, onClose, onOpen} = useDisclouse(false);
  
const contactsRef = collection(db, "contacts"); 
  useEffect(() => {
    const getContacts = async () => {
      try {
        
        
        onSnapshot(contactsRef, (snapshot)=>{
          const contactLists = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setContacts(contactLists);
        return contactLists;
        })
        
      } catch (error) {
        console.log(error);
      }
    };
    getContacts();
  }, []);

  // 🔥 Delete both from Firestore and local state
  const deleteContact = async (id) => {
    try {
      await deleteDoc(doc(db, "contacts", id));
      setContacts((prevContacts) =>
        prevContacts.filter((contact) => contact.id !== id)
      );
       toast.success("Contact Deleted Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  const filterContacts = (e)=>{
    const value = e.target.value;
    const contactsRef = collection(db, "contacts"); 
      onSnapshot(contactsRef, (snapshot)=>{
          const contactLists = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const filteredContacts = contactLists.filter(
          (contact) => contact.name.toLowerCase().includes(value.toLowerCase())
        )

        setContacts(filteredContacts);



        return filteredContacts;
        })
        
  }


  return (
    <>
    
      <div className="max-w-[370px] mx-auto px-4">
        <Navbar />
        <div className="flex gap-2">
          <div className="flex relative flex-grow items-center">
            <IoMdSearch className="text-white ml-1 text-3xl absolute" />
            <input
            onChange={filterContacts}
              type="text"
              className="flex-grow pl-9 h-10 text-white 
              bg-transparent border border-white rounded-md"
            />
          </div>

          <div className="text-white cursor-pointer text-5xl">
            <FaCirclePlus onClick={onOpen} />
          </div>
        </div>

        <div className="mt-4 gap-3 flex flex-col">
          {contacts.length <= 0 ? <NotFoundContact/> : contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onDelete={deleteContact} // ✅ pass function
            />
          ))}

        </div>
        
        
      </div>
      <AddandUpdateContact onClose={onClose} isOpen={isOpen} />
          <ToastContainer position="bottom-center"/>
      
    </>
  );
}

export default App;
