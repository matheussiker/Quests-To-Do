import { useState } from "react";
import AddQuest from "./AddQuest"
import QuestList from "./QuestList";

function App() {
  const localQuests = JSON.parse(window.localStorage.getItem("quests")) || [];
  const [quests, setQuests] = useState(localQuests);

  function saveEditQuest(quest, title) {
    let auxQuests = [...quests];
    const editeQuest ={
      id: quest.id,
      title: title || quest.title,
      status: quest.status,
      created_at: quest.created_at,
    };

    const findQuestPosition = auxQuests.findIndex(
      (quest) => quest.id === editeQuest.id
    );

    auxQuests.splice(findQuestPosition, 1, editeQuest)

    localStorage.setItem("quests", JSON.stringify(auxQuests));
    getQuests();  
  }
  function saveConcludedQuest(quest) {
    let auxQuests = [...quests];
    const editeQuest ={
      id: quest.id,
      title: quest.title,
      status: "concluido",
      created_at: quest.created_at,
    };

    const findQuestPosition = auxQuests.findIndex(
      (quest) => quest.id === editeQuest.id
    );

    auxQuests.splice(findQuestPosition, 1, editeQuest)

    localStorage.setItem("quests", JSON.stringify(auxQuests));
    getQuests();  
  }

  function saveAddQuest(title){
    let auxQuests = [...quests];
    let id = 0;
    if (auxQuests.length){
        id = auxQuests[auxQuests.length - 1].id;
    }

    id++;

    const createdQuest = {
      id: id,
      title: title,
      status: "aberto",
      created_at: new Date(Date.now()).toUTCString(),
    };

    auxQuests.push(createdQuest);
    localStorage.setItem("quests", JSON.stringify(auxQuests));
    getQuests();
  }

  function saveDeleteQuest(quest){
      let auxQuests = [...quests];

      const filterAuxQuests = auxQuests.filter(
        (auxQuests) => auxQuests.id !==  quest.id
      );

      localStorage.setItem("quests", JSON.stringify(filterAuxQuests));
      getQuests();
  }

  function getQuests(){
    setQuests(JSON.parse(window.localStorage.getItem("quests")))
  }

  const ConcludedQuest = quests.filter((quest) => quest.status === "concluido");
  const notConcludedQuest = quests.filter((quest) => quest.status === "aberto");

  return (
    <div className="flex h-screen justify-center items-center bg-[#292F3A]">
      <div className="card flex flex-col w-[80%] lg:w-[50%] h-[70%] min-h-0 shadow-md 
      rounded-sm transform ease-out duration-300 items-center p-10 gap-5">
        <h1 className="text-5xl font-work font-bold w-fit text-center text-[#AEB8CA]">
          Quests To Do
        </h1>
        <AddQuest saveAddQuest={saveAddQuest}/>

        <div className="flex flex-col gap-4 w-full items-center">
          <h2>Abertas</h2>
           <QuestList
            quests={notConcludedQuest}
            saveConcludedQuest={saveConcludedQuest}
            saveEditQuest={saveEditQuest}
            saveDeleteQuest={saveDeleteQuest}
         />
        </div>

        <div className="flex flex-col gap-4 w-full items-center">
          <h2>Concluídas</h2>
           <QuestList
            quests={ConcludedQuest}
            saveConcludedQuest={saveConcludedQuest}
            saveEditQuest={saveEditQuest}
            saveDeleteQuest={saveDeleteQuest}
         />
        </div>
       
      </div>
    </div>
  )
}

export default App
