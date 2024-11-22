import React, { useEffect, useState } from 'react';
import { db1 } from '../Firebase';
import { onValue, ref as dbRef } from 'firebase/database';
import Link from 'next/link';
import Image from 'next/image';

interface Item {
  id: string;
  link: string | null;
  nombre: string;
  documento: string | null;
  icono: string;
  order: number; // Añadimos el campo order
}

const ItemsComponent = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const itemsRef = dbRef(db1, 'items');
    const unsubscribe = onValue(itemsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const itemsList: Item[] = Object.keys(data).map((key) => ({
          id: key,
          link: data[key].link || null,
          nombre: data[key].nombre,
          documento: data[key].documento || null,
          icono: data[key].icono,
          order: data[key].order || 0, // Usamos 0 como valor por defecto si no existe order
        }));
        // Ordenamos los items por el campo order
        itemsList.sort((a, b) => a.order - b.order);
        setItems(itemsList);
      } else {
        setItems([]);
      }
      setLoading(false);
    }, (error) => {
      setError(error.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <p>Cargando...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className='grid place-items-center h-screen'>
      <div className='w-80 flex flex-col bg-white text-black p-5 rounded-10 shadow-lg opacity-90'>
        {items.length === 0 ? (
          <p>No hay ítems disponibles.</p>
        ) : (
          items.map((item) => {
            const href = item.link || item.documento;
            if (!href) {
              return null; // Si no hay href válido, no renderizar el ítem.
            }

            return (
              <Link
                key={item.id}
                href={href}
                className='w-full flex py-2 px-4 mt-1 border border-transparent text-sm font-medium shadow-xl text-[#003c71] bg-white hover:bg-[#003c71] hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src={item.icono} width={30} height={30} alt={item.nombre} />
                <p className='ml-auto mt-[3%] text-center'>{item.nombre}</p>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ItemsComponent;