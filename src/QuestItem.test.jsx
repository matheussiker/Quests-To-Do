import QuestItem from "./QuestItem";
import { render, screen, fireEvent} from "@testing-library/react";
import { test, describe, expect}   from "@jest/globals";

const createdQuest = {
    id: 1,
    title: "Teste Quest",
    status: "aberto",
    created_at: new Date(Date.now()).toUTCString(),
};

const concluededQuest = {
    id: 2,
    title: "Teste Quest Concluido",
    status: "concluido",
    created_at: new Date(Date.now()).toUTCString(),
};


describe("testando item", ()=>{
    test("testando se está visível", ()=>{
        render(<QuestItem quest={createdQuest} />);

        expect(screen.getByTestId("questItem")).toBeVisible();

        expect(screen.getByTestId("title")).toBe(
           "Teste Quest"
        );
    });

    test("testando se a edição esá acessível", () =>{
        render(<QuestItem quest={createdQuest} />);

        expect(screen.getByTestId("buttons")).toBeVisible();

        fireEvent.click(screen.getByTestId("editButton"));

        expect(screen.getByTestId("input")).toBeVisible();
    });
});

