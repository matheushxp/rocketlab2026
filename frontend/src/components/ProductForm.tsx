import { useState, useEffect, FormEvent } from 'react'
import { Produto, ProdutoCreate } from '../types'

interface ProductFormProps {
  produto?: Produto
  onSave: (produto: ProdutoCreate) => void
  onCancel: () => void
}

function ProductForm({ produto, onSave, onCancel }: ProductFormProps) {
  const [form, setForm] = useState<ProdutoCreate>({
    nome_produto: produto?.nome_produto || '',
    categoria_produto: produto?.categoria_produto || '',
    peso_produto_gramas: produto?.peso_produto_gramas,
    comprimento_centimetros: produto?.comprimento_centimetros,
    altura_centimetros: produto?.altura_centimetros,
    largura_centimetros: produto?.largura_centimetros,
    imagem_url: produto?.imagem_url || '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setForm({
      nome_produto: produto?.nome_produto || '',
      categoria_produto: produto?.categoria_produto || '',
      peso_produto_gramas: produto?.peso_produto_gramas,
      comprimento_centimetros: produto?.comprimento_centimetros,
      altura_centimetros: produto?.altura_centimetros,
      largura_centimetros: produto?.largura_centimetros,
      imagem_url: produto?.imagem_url || '',
    })
    setErrors({})
  }, [produto])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!form.nome_produto.trim()) {
      newErrors.nome_produto = 'Product name is required'
    }

    if (!form.categoria_produto.trim()) {
      newErrors.categoria_produto = 'Category is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (validateForm()) {
      onSave(form)
    }
  }

  const handleChange = (field: keyof ProdutoCreate, value: any) => {
    setForm({ ...form, [field]: value })
    // Clear error for this field
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      {/* Basic Information */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ margin: '0 0 1rem 0', color: 'var(--text-primary)' }}>
          📝 Basic Information
        </h4>

        <div className="form-group">
          <label htmlFor="nome_produto">Product Name *</label>
          <input
            id="nome_produto"
            type="text"
            value={form.nome_produto}
            onChange={(e) => handleChange('nome_produto', e.target.value)}
            placeholder="Enter product name"
            required
            style={errors.nome_produto ? { borderColor: 'var(--danger)' } : {}}
          />
          {errors.nome_produto && (
            <small style={{ color: 'var(--danger)', marginTop: '0.25rem' }}>
              {errors.nome_produto}
            </small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="categoria_produto">Category *</label>
          <input
            id="categoria_produto"
            type="text"
            value={form.categoria_produto}
            onChange={(e) => handleChange('categoria_produto', e.target.value)}
            placeholder="Enter product category"
            required
            style={errors.categoria_produto ? { borderColor: 'var(--danger)' } : {}}
          />
          {errors.categoria_produto && (
            <small style={{ color: 'var(--danger)', marginTop: '0.25rem' }}>
              {errors.categoria_produto}
            </small>
          )}
        </div>
      </div>

      {/* Physical Dimensions */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ margin: '0 0 1rem 0', color: 'var(--text-primary)' }}>
          📏 Physical Dimensions
        </h4>

        <div className="form-group">
          <label htmlFor="peso_produto_gramas">Weight (grams)</label>
          <input
            id="peso_produto_gramas"
            type="number"
            step="0.01"
            value={form.peso_produto_gramas || ''}
            onChange={(e) =>
              handleChange(
                'peso_produto_gramas',
                e.target.value ? parseFloat(e.target.value) : undefined
              )
            }
            placeholder="Enter weight in grams"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="comprimento_centimetros">Length (cm)</label>
            <input
              id="comprimento_centimetros"
              type="number"
              step="0.01"
              value={form.comprimento_centimetros || ''}
              onChange={(e) =>
                handleChange(
                  'comprimento_centimetros',
                  e.target.value ? parseFloat(e.target.value) : undefined
                )
              }
              placeholder="Enter length"
            />
          </div>

          <div className="form-group">
            <label htmlFor="altura_centimetros">Height (cm)</label>
            <input
              id="altura_centimetros"
              type="number"
              step="0.01"
              value={form.altura_centimetros || ''}
              onChange={(e) =>
                handleChange(
                  'altura_centimetros',
                  e.target.value ? parseFloat(e.target.value) : undefined
                )
              }
              placeholder="Enter height"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="largura_centimetros">Width (cm)</label>
          <input
            id="largura_centimetros"
            type="number"
            step="0.01"
            value={form.largura_centimetros || ''}
            onChange={(e) =>
              handleChange(
                'largura_centimetros',
                e.target.value ? parseFloat(e.target.value) : undefined
              )
            }
            placeholder="Enter width"
          />
        </div>

        <div className="form-group">
          <label htmlFor="imagem_url">Image URL</label>
          <input
            id="imagem_url"
            type="text"
            value={form.imagem_url || ''}
            onChange={(e) => handleChange('imagem_url', e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
          <small style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Optional: add a direct image URL (must point to the image file, like .jpg or .png). Page URLs do not work.
          </small>
        </div>
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          ❌ Cancel
        </button>
        <button type="submit" className="btn-primary">
          {produto ? '💾 Update Product' : '➕ Add Product'}
        </button>
      </div>
    </form>
  )
}

export default ProductForm