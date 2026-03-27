import dados from './add.json';

let contatos = [...dados];

export const getContatos = () => contatos;

export const addContato = (novo) => {
  contatos.push(novo);
};

export const deleteContato = (id) => {
  contatos = contatos.filter(c => c.id !== id);
};

export const updateContato = (id, novo) => {
  contatos = contatos.map(c =>
    c.id === id ? { ...c, ...novo } : c
  );
};