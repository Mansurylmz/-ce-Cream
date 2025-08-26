import { render,screen } from "@testing-library/react";
import Cartİnfo from "../components/modal/cartInfo";
import { useDispatch } from "react-redux";
import userEvent from "@testing-library/user-event";


jest.mock("react-redux",()=>({
    useDispatch:jest.fn()
}))

describe("Cartİnfo component",()=>{

    const dispatchMock=jest.fn()

    beforeEach(()=>{
        useDispatch.mockReturnValue(dispatchMock)
    })

    afterEach(()=>{
        jest.clearAllMocks()
    })

    test("ara toplam,kargo değeri doğru şekilde renderlenır",()=>{
        const cart=[{id:1,name:"Vanilya",price:25,amount:2},
            {id:2,name:"Çikolata",price:30,amount:1}
        ]
        const close=jest.fn()
        render(<Cartİnfo cart={cart} close={close} />)
        expect(screen.getByTestId("subtotal")).toHaveTextContent("80₺")
        expect(screen.getByTestId("shipping")).toHaveTextContent("20₺")
        expect(screen.getByTestId("total")).toHaveTextContent("100₺")
    });

    test("sipariş ver butonu tıklayınca aksiyon tetiklenir",async()=>{

        const user=userEvent.setup()
        const cart=[{id:1,name:"Vanilya",price:25,amount:2},
            {id:2,name:"Çikolata",price:30,amount:1}
        ]
        const close=jest.fn()
        render(<Cartİnfo cart={cart} close={close} />)

        const button=screen.getByRole("button")
        await user.click(button)

        expect(dispatchMock).toHaveBeenCalled()
        expect(close).toHaveBeenCalled()
        
    });

    test("hiç ürün yoksa sipariş butonu inaktiftir",()=>{
        const user=userEvent.setup()
        const cart=[]
        const close=jest.fn()
        render(<Cartİnfo cart={cart} close={close} />)
        const button=screen.getByRole("button")
        expect(button).toBeDisabled()
    });


    test("100 tl üzeri kargo ücretsiz olur",()=>{

        const cart=[{id:1,name:"Vanilya",price:25,amount:5},
            {id:2,name:"Çikolata",price:30,amount:1}
        ]
        const close=jest.fn()
        render(<Cartİnfo cart={cart} close={close} />)

        expect(screen.getByTestId("shipping")).toHaveTextContent(/ücretsiz/i)
    });
})