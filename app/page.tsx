"use client";
import { useState } from 'react';

export default function SupermercadoEBA() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: 'Arroz Largo Fino',
      category: 'Almacén',
      price: 2800,
      image:
        'https://images.unsplash.com/photo-1516684732162-798a0062be99?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Aceite Girasol 1.5L',
      category: 'Almacén',
      price: 3900,
      image:
        'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 3,
      name: 'Leche Entera 1L',
      category: 'Almacén',
      price: 1800,
      image:
        'https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 4,
      name: 'Fideos Spaghetti',
      category: 'Almacén',
      price: 2200,
      image:
        'https://images.unsplash.com/photo-1551462147-37885acc36f1?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 5,
      name: 'Coca Cola 2L',
      category: 'Bebidas',
      price: 4500,
      image:
        'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 6,
      name: 'Agua Mineral',
      category: 'Bebidas',
      price: 1500,
      image:
        'https://images.unsplash.com/photo-1564419320461-6870880221ad?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 7,
      name: 'Jugo Naranja',
      category: 'Bebidas',
      price: 2300,
      image:
        'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 8,
      name: 'Lavandina 1L',
      category: 'Limpieza',
      price: 2100,
      image:
        'https://images.unsplash.com/photo-1583947582886-f40ec95dd752?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 9,
      name: 'Detergente',
      category: 'Limpieza',
      price: 2600,
      image:
        'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 10,
      name: 'Papas Fritas',
      category: 'Snacks',
      price: 1900,
      image:
        'https://images.unsplash.com/photo-1566478989037-eec170784d0b?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const categories = ['Almacén', 'Bebidas', 'Limpieza', 'Snacks'];

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const sendWhatsApp = () => {
    const message = cart
      .map(
        (item) =>
          `• ${item.name} x${item.quantity} - $${
            item.price * item.quantity
          }`
      )
      .join('%0A');

    const url = `https://wa.me/5493875243384?text=Hola Supermercado EBA, quiero realizar este pedido:%0A%0A${message}%0A%0ATotal: $${total}`;

    window.open(url, '_blank');
  };

  return (
    <div className="bg-gray-100 min-h-screen pb-40">
      <header className="bg-green-600 text-white p-5 sticky top-0 z-50 shadow-lg">
        <h1 className="text-3xl font-bold">Supermercado EBA</h1>
        <p className="text-green-100 mt-1">
          Pedidos por WhatsApp y Web
        </p>

        <input
          type="text"
          placeholder="Buscar productos..."
          className="w-full mt-4 p-3 rounded-2xl text-black"
        />
      </header>

      <section className="p-4">
        <div className="bg-gradient-to-r from-green-600 to-green-400 rounded-3xl p-6 text-white shadow-xl">
          <h2 className="text-3xl font-bold">Ofertas del día</h2>
          <p className="mt-2">Comprá fácil desde tu celular.</p>
        </div>
      </section>

      {categories.map((category) => (
        <section key={category} className="p-4">
          <h2 className="text-2xl font-bold mb-4">{category}</h2>

          <div className="grid grid-cols-1 gap-4">
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl shadow-lg overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-4">
                    <h3 className="text-xl font-bold">
                      {product.name}
                    </h3>

                    <p className="text-green-600 font-bold text-2xl mt-2">
                      ${product.price}
                    </p>

                    <button
                      onClick={() => addToCart(product)}
                      className="w-full mt-4 bg-green-600 text-white py-3 rounded-2xl font-bold"
                    >
                      Agregar al carrito
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </section>
      ))}

      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t p-4 max-h-[300px] overflow-auto">
        <h2 className="text-2xl font-bold mb-4">
          Carrito ({cart.length})
        </h2>

        {cart.length === 0 ? (
          <p className="text-gray-500">No hay productos.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between mb-3"
              >
                <div>
                  <h3 className="font-bold">{item.name}</h3>
                  <p>
                    {item.quantity} x ${item.price}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-3 py-2 rounded-xl"
                >
                  Eliminar
                </button>
              </div>
            ))}

            <div className="mt-4 border-t pt-4">
              <h3 className="text-2xl font-bold">
                Total: ${total}
              </h3>

              <button
                onClick={sendWhatsApp}
                className="w-full mt-4 bg-green-600 text-white py-4 rounded-2xl text-xl font-bold"
              >
                Enviar pedido por WhatsApp
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
