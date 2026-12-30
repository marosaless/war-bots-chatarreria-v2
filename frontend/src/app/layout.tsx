import type { Metadata } from 'next';
import React from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'WAR-BOTS — La Chatarrería y Subastas (Módulo 2)',
  description:
    'Interfaz del Módulo 2: subastas activas, inventario embargado y tasación, historial de remates y Chatarra Express.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
