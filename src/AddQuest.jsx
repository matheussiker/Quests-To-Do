import { useState } from "react";

function AddQuest(props) {
    const [title, setTitle] = useState();

    return (
        <div className="flex gap-4 w-full justify-center items-center">
            <input 
                placeholder="quest"
                className="rounded-full bg-[#393939] text-[#AEB8CA] pl-2 input-sm flex w-[70%] focus:outline-none"
                onChange={(e) => setTitle(e.target.value)}
            />
            <button className="flex items-center text-center rounded-full bg-[#7138F5]  text-[#FFFFFF] w-7 h-7 px-2 pb-1
            text-lg transform ease-out duration-300"
            onClick={() => props.saveAddQuest(title)}>
                +
            </button>
        </div>
    );
}

export default AddQuest;