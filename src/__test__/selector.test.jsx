import { render,screen } from "@testing-library/react"
import Selector from "../components/list/selector"
import userEvent from "@testing-library/user-event"

describe("selector bileşeni",()=>{
    const mockFn=jest.fn()
    it("cornet seçilince butonun arka planı değişir",()=>{
        render(<Selector selectedType="cornet" handleType={()=>{}} />)
        const cornetButton=screen.getByRole("button",{name:/külahta/i})
        expect(cornetButton).toHaveClass("bg-white text-black")
        const cupButton=screen.getByRole("button",{name:/bardakta/i})
        expect(cupButton).not.toHaveClass("bg-white text-black")
    })
    it("cup seçilince butonun arka planı değişir",()=>{
        render(<Selector selectedType="cup" handleType={()=>{}} />)
        const cornetButton=screen.getByRole("button",{name:/külahta/i})
        expect(cornetButton).not.toHaveClass("bg-white text-black")
        const cupButton=screen.getByRole("button",{name:/bardakta/i})
        expect(cupButton).toHaveClass("bg-white text-black")
    })
    it("butonlara tıklanınca fonksiyon doğru parametrelerle çalışır",async()=>{
        const user=userEvent.setup()
        render(<Selector selectedType={null} handleType={mockFn} />)
        const cornetButton=screen.getByRole("button",{name:/külahta/i})
        const cupButton=screen.getByRole("button",{name:/bardakta/i})
        await user.click(cupButton)
        expect(mockFn).toHaveBeenCalledWith("cup");
        
        await user.click(cornetButton)
        expect(mockFn).toHaveBeenCalledWith("cornet")
    })
})