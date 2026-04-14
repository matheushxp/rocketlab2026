import axios from 'axios';
import { Produto, ProdutoCreate } from './types';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

export const getProdutos = () => api.get<Produto[]>('/produtos/');
export const getProduto = (id: string) => api.get<Produto>(`/produtos/${id}`);
export const createProduto = (produto: ProdutoCreate) => api.post<Produto>('/produtos/', produto);
export const updateProduto = (id: string, produto: ProdutoCreate) => api.put<Produto>(`/produtos/${id}`, produto);
export const deleteProduto = (id: string) => api.delete(`/produtos/${id}`);
export const searchProdutos = (q: string) => api.get<Produto[]>(`/produtos/busca/?q=${q}`);
export const getAvaliacaoMedia = (id: string) => api.get<{avaliacao_media: number | null}>(`/produtos/${id}/avaliacao-media`);

export default api;