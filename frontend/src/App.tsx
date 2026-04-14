import { useState, useEffect } from 'react'
import './App.css'
import { Produto, ProdutoCreate } from './types'
import { getProdutos, searchProdutos, createProduto, updateProduto, deleteProduto } from './api'
import ProductForm from './components/ProductForm'

function App() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editingProduto, setEditingProduto] = useState<Produto | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    loadProdutos()
  }, [])

  const loadProdutos = () => {
    setLoading(true)
    getProdutos()
      .then(response => {
        setProdutos(response.data)
        setLoading(false)
      })
      .catch(error => {
        console.error(error)
        showMessage('error', error.response?.data?.detail || 'Failed to load products')
        setLoading(false)
      })
  }

  const handleSearch = () => {
    if (search.trim()) {
      setLoading(true)
      searchProdutos(search)
        .then(response => {
          setProdutos(response.data)
          setLoading(false)
        })
        .catch(error => {
          console.error(error)
          showMessage('error', error.response?.data?.detail || 'Search failed')
          setLoading(false)
        })
    } else {
      loadProdutos()
    }
  }

  const handleCreate = (produto: ProdutoCreate) => {
    createProduto(produto)
      .then(response => {
        setProdutos(prev => [response.data, ...prev])
        setShowForm(false)
        showMessage('success', 'Product created successfully')
      })
      .catch(error => {
        console.error(error)
        showMessage('error', error.response?.data?.detail || error.message || 'Failed to create product')
      })
  }

  const handleUpdate = (produto: ProdutoCreate) => {
    if (editingProduto) {
      updateProduto(editingProduto.id_produto, produto)
        .then(response => {
          setProdutos(prev => prev.map(item => item.id_produto === editingProduto.id_produto ? response.data : item))
          setEditingProduto(null)
          setShowForm(false)
          showMessage('success', 'Product updated successfully')
        })
        .catch(error => {
          console.error(error)
          showMessage('error', error.response?.data?.detail || error.message || 'Failed to update product')
        })
    }
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduto(id)
        .then(() => {
          loadProdutos()
          showMessage('success', 'Product deleted successfully')
        })
        .catch(error => {
          console.error(error)
          showMessage('error', error.response?.data?.detail || 'Failed to delete product')
        })
    }
  }

  const handleSave = (produto: ProdutoCreate) => {
    if (editingProduto) {
      handleUpdate(produto)
    } else {
      handleCreate(produto)
    }
  }

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 4000)
  }

  const handleClearSearch = () => {
    setSearch('')
    loadProdutos()
  }

  const handleAddProduct = () => {
    setEditingProduto(null)
    setShowForm(true)
  }

  const handleEditProduct = (produto: Produto) => {
    setEditingProduto(produto)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingProduto(null)
  }

  const defaultProductImageUrl = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=260&fit=crop'

  const getProductImageUrl = (produto: Produto) => {
    if (produto.imagem_url && produto.imagem_url.trim()) {
      return produto.imagem_url
    }

    // Generate category-specific images based on product category
    const categoryImages: Record<string, string> = {
      'Eletrônicos': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=260&fit=crop',
      'Informática': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=260&fit=crop',
      'Celulares': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=260&fit=crop',
      'Computadores': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=260&fit=crop',
      'Games': 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=260&fit=crop',
      'Acessórios': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=260&fit=crop',
      'Casa': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=260&fit=crop',
      'Cozinha': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=260&fit=crop',
      'Esporte': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=260&fit=crop',
      'Livros': 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=260&fit=crop',
      'Roupas': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=260&fit=crop',
      'Calçados': 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=260&fit=crop',
      'Beleza': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=260&fit=crop',
      'Saúde': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=260&fit=crop',
    }

    // Get category from product
    const category = produto.categoria_produto || 'Acessórios'

    // If category has a specific image, use it
    if (categoryImages[category]) {
      return categoryImages[category]
    }

    // Fallback to a generic product image
    return 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=260&fit=crop'
  }

  return (
    <div className="app">
      {/* Header */}
      <header>
        <div className="container">
          <h1>🛍️ Product Management System</h1>
          <p>Manage your e-commerce products with ease</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="main-content">
        <div className="container">
          {/* Messages */}
          {message && (
            <div className={`message ${message.type}`}>
              {message.text}
            </div>
          )}

          {/* Search Section */}
          <div className="search-section">
            <div className="search-bar">
              <div className="search-input-group">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Search by product name, category..."
                />
                <button onClick={handleSearch}>🔍 Search</button>
                {search && (
                  <button className="btn-secondary" onClick={handleClearSearch}>
                    Clear
                  </button>
                )}
              </div>
              <button className="add-product-btn" onClick={handleAddProduct}>
                ✨ Add New Product
              </button>
            </div>
          </div>

          {/* Form Modal */}
          {showForm && (
            <div className="modal-overlay" onClick={handleCloseForm}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2>
                    {editingProduto ? '✏️ Edit Product' : '➕ Add New Product'}
                  </h2>
                </div>
                <ProductForm
                  produto={editingProduto || undefined}
                  onSave={handleSave}
                  onCancel={handleCloseForm}
                />
              </div>
            </div>
          )}

          {/* Products Section */}
          {loading ? (
            <div className="loading-spinner">
              <span className="spinner"></span> Loading products...
            </div>
          ) : produtos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📦</div>
              <h3>No products found</h3>
              <p>
                {search
                  ? 'Try adjusting your search terms'
                  : 'Create your first product to get started'}
              </p>
              {!search && (
                <button className="btn-primary" onClick={handleAddProduct}>
                  ✨ Add First Product
                </button>
              )}
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>
                  📦 {produtos.length} Product{produtos.length !== 1 ? 's' : ''} Found
                </h3>
              </div>
              <div className="product-list">
                {produtos.map(produto => (
                  <div key={produto.id_produto} className="product-card">
                    <div className="product-image-wrapper">
                      <img
                        src={getProductImageUrl(produto)}
                        alt={produto.nome_produto}
                        className="product-image"
                        onError={(event) => {
                          const target = event.currentTarget
                          if (target.src !== defaultProductImageUrl) {
                            target.src = defaultProductImageUrl
                          }
                        }}
                      />
                    </div>
                    <div className="product-header">
                      <h3>{produto.nome_produto}</h3>
                      <p className="product-category">{produto.categoria_produto}</p>
                    </div>
                    <div className="product-body">
                      <div className="product-info">
                        <div className="product-info-item">
                          <span className="product-info-label">Weight</span>
                          <span className="product-info-value">
                            {produto.peso_produto_gramas}g
                          </span>
                        </div>
                        <div className="product-info-item">
                          <span className="product-info-label">Height</span>
                          <span className="product-info-value">
                            {produto.altura_centimetros}cm
                          </span>
                        </div>
                        <div className="product-info-item">
                          <span className="product-info-label">Width</span>
                          <span className="product-info-value">
                            {produto.largura_centimetros}cm
                          </span>
                        </div>
                        <div className="product-info-item">
                          <span className="product-info-label">Length</span>
                          <span className="product-info-value">
                            {produto.comprimento_centimetros}cm
                          </span>
                        </div>
                      </div>
                      <div className="product-rating">
                        <div className="rating-stars">⭐⭐⭐⭐⭐</div>
                        <div className="rating-value">Highly Rated</div>
                      </div>
                    </div>
                    <div className="product-footer">
                      <button
                        className="btn-edit"
                        onClick={() => handleEditProduct(produto)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(produto.id_produto)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App