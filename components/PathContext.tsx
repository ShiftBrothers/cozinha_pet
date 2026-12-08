import React, { createContext, useContext } from 'react';

// Caminho da página atual ("/", "/cardapios"...). Vem do build na
// pré-renderização e de window.location no navegador.
const PathContext = createContext('/');

export const PathProvider: React.FC<{ path: string; children: React.ReactNode }> = ({ path, children }) => (
  <PathContext.Provider value={path}>{children}</PathContext.Provider>
);

export const usePath = () => useContext(PathContext);
