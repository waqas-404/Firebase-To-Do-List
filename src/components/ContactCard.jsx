import { IoPersonCircleOutline } from "react-icons/io5";
import { IoMdTrash } from "react-icons/io";
import { RiEditCircleLine } from "react-icons/ri";
import AddandUpdateContact from "./AddandUpdateContact";
import useDisclouse from "../useDisclouse";

function ContactCard({ contact, onDelete }) {
  const {isOpen, onClose, onOpen} = useDisclouse(false);
  
 
  return (
    <>
    <div
      key={contact.id}
      className="bg-orange-200 items-center p-2 justify-between flex rounded-lg"
    >
      <div className="flex items-center gap-1">
        <IoPersonCircleOutline className="text-4xl text-orange-300" />
        <div>
          <h2 className="text-medium">{contact.name}</h2>
          <p className="text-sm">{contact.email}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <RiEditCircleLine onClick={onOpen} className="text-3xl cursor-pointer" />
        <IoMdTrash
          onClick={() => onDelete(contact.id)}
          className="text-3xl text-orange-400 cursor-pointer"
        />
      </div>
    </div>
    <AddandUpdateContact contact={contact} isUpdate isOpen={isOpen} onClose={onClose}/>
    </>
  );
}

export default ContactCard;
