import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Home from '@/pages/Home'

const Wrapper = ({ children }: { children: React.ReactNode }) => (
  <HelmetProvider>
    <BrowserRouter>
      {children}
    </BrowserRouter>
  </HelmetProvider>
)

describe('Home Page', () => {
  it('renders hero section', () => {
    render(<Home />, { wrapper: Wrapper })
    
    expect(screen.getByText(/Vístete de alegría/)).toBeInTheDocument()
    expect(screen.getByText(/Comprar Mujer/)).toBeInTheDocument()
    expect(screen.getByText(/Ver Novedades/)).toBeInTheDocument()
  })

  it('renders category sections', () => {
    render(<Home />, { wrapper: Wrapper })
    
    expect(screen.getByText(/Compra por categoría/)).toBeInTheDocument()
    expect(screen.getByText(/Mujer/)).toBeInTheDocument()
    expect(screen.getByText(/Bebé 0–24m/)).toBeInTheDocument()
  })

  it('renders product sections', () => {
    render(<Home />, { wrapper: Wrapper })
    
    expect(screen.getByText(/Novedades de la semana/)).toBeInTheDocument()
    expect(screen.getByText(/Más vendidos/)).toBeInTheDocument()
  })

  it('renders newsletter form', () => {
    render(<Home />, { wrapper: Wrapper })
    
    expect(screen.getByText(/10% OFF en tu primera compra/)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Tu email para el cupón/)).toBeInTheDocument()
  })
})
