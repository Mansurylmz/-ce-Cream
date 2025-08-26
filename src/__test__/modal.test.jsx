import { render,screen } from "@testing-library/react";
import Modal from "../components/modal";
import { useSelector } from "react-redux";
import Cartİnfo from "../components/modal/cartInfo";
import Cartİtem from "../components/modal/cartItem";
import userEvent from "@testing-library/user-event";

//useselector mock
jest.mock("react-redux",()=>({
    useSelector:jest.fn()
}))

jest.mock("../components/modal/cartInfo",()=>()=><h1>Cart Info</h1>)
jest.mock("../components/modal/cartItem",()=>()=><h1>Cart Item</h1>)

describe("modal testleri",()=>{
    const closeMock=jest.fn()
    it("isopen propuna gore modal acılır",()=>{
        useSelector.mockReturnValue({cart:[]})
        const {rerender}= render(<Modal isOpen={false} close={closeMock}/>)
        expect(screen.queryByTestId("modal")).toBeNull();

        rerender(<Modal isOpen={true} close={closeMock}/>)
        screen.getByTestId("modal")
    });
    it("X butonuna tıklayınca close fonksiyonu calısır",async()=>{
        const user=userEvent.setup()
        useSelector.mockReturnValue({cart:[]})
        render(<Modal isOpen={true} close={closeMock}/>)
        const closeBtn=screen.getByTestId("close")
        await user.click(closeBtn)
        expect(closeMock).toHaveBeenCalled()

    });
    it("sepetin doluluk durumuna gore ekrana uyarı basılır ",()=>{
       
        useSelector.mockReturnValue({cart:[]})
        const {rerender}= render(<Modal isOpen={true} close={closeMock}/>)
        screen.getByText(/henüz/i)

        useSelector.mockReturnValue({cart:[1,2,3,4]})
        rerender(<Modal isOpen={true} close={closeMock}/>)
        expect(screen.queryByText(/henüz/i)).toBeNull()
    });
    it("sepet dolu ise her bir eleman için kart basılır",()=>{
        useSelector.mockReturnValue({cart:[1,2,3,4]})
        render(<Modal isOpen={true} close={closeMock}/>)
        const items=screen.getAllByTestId("heading",{name:"Cart Item"})
        expect(items.length).toBe(4)
    });
})