import { render, screen } from '@testing-library/react'
import Hero from '@/components/hero/Hero'

describe('Hero Component', () => {
  it('renders hero content', () => {
    render(<Hero />)
    
    expect(screen.getByText(/Vístete de alegría/)).toBeInTheDocument()
    expect(screen.getByText(/Nueva colección D'shopping/)).toBeInTheDocument()
  })

  it('renders call-to-action buttons', () => {
    render(<Hero />)
    
    const comprarButton = screen.getByRole('button', { name: /Comprar Mujer/ })
    const novedadesButton = screen.getByRole('button', { name: /Ver Novedades/ })
    
    expect(comprarButton).toBeInTheDocument()
    expect(novedadesButton).toBeInTheDocument()
  })

  it('has proper heading structure for accessibility', () => {
    render(<Hero />)
    
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent(/Vístete de alegría/)
  })
})
