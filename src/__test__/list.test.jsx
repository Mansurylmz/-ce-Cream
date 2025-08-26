import { render,screen, waitFor } from "@testing-library/react";
import List from "../components/list";
import api from "../utils/api"
import Card from "../components/list/card";

import { mockData } from "../utils/constant";

jest.mock("../utils/api")
jest.mock("../components/list/card")


describe("list bileşen testleri",()=>{

    beforeEach(()=>{
        jest.clearAllMocks()
    })

    it("apiden cevap gelmediğinde ekranda loader vardır",async()=>{

        api.get.mockResolvedValueOnce({data:[]})
        render(<List/>)
        screen.getByTestId("list-loader")
        await waitFor(()=>expect(screen.queryByTestId("list-loader")).toBeNull())
    });
    it("apiden error cevap geldiğinde ekranda error vardır",async()=>{
        const errMsg="Bağlantı zaman aşımına uğradı"
        api.get.mockRejectedValueOnce(new Error(errMsg))
        render(<List/>)
        await waitFor(()=>screen.getByTestId("error"))
    });
    it("apiden başarılı cevap gelince ekrana kartlar gelir vardır", async()=>{
        Card.mockImplementation(({item})=><div>{item.name}</div>)
        api.get.mockResolvedValueOnce({data:mockData})
        render(<List/>)
        await waitFor(()=>{
            mockData.forEach((item)=>screen.getByText(item.name))
        })
    });
})