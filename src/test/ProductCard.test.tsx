import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ProductCard from '@/components/product/ProductCard'

const mockProduct = {
  name: 'Test Product',
  price: 19990,
  image: 'https://picsum.photos/600/800',
  badge: 'Nuevo'
}

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    render(<ProductCard {...mockProduct} />)
    
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('₡19,990')).toBeInTheDocument()
    expect(screen.getByText('Nuevo')).toBeInTheDocument()
    expect(screen.getByRole('img')).toHaveAttribute('alt', 'Test Product')
  })

  it('renders without badge when not provided', () => {
    const productWithoutBadge = { ...mockProduct }
    delete productWithoutBadge.badge
    
    render(<ProductCard {...productWithoutBadge} />)
    
    expect(screen.queryByText('Nuevo')).not.toBeInTheDocument()
  })

  it('handles add to cart button click', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation()
    
    render(<ProductCard {...mockProduct} />)
    
    const addButton = screen.getByRole('button', { name: /Agregar Test Product al carrito/ })
    fireEvent.click(addButton)
    
    expect(screen.getByText('Agregando...')).toBeInTheDocument()
    
    await waitFor(() => {
      expect(screen.getByText('Agregar')).toBeInTheDocument()
    })
    
    expect(consoleSpy).toHaveBeenCalledWith('Agregado: Test Product')
    consoleSpy.mockRestore()
  })

  it('disables button while loading', () => {
    render(<ProductCard {...mockProduct} />)
    
    const addButton = screen.getByRole('button', { name: /Agregar Test Product al carrito/ })
    fireEvent.click(addButton)
    
    expect(addButton).toBeDisabled()
  })
})
