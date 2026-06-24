"use client";

import {
  Bell,
  Bike,
  CalendarClock,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  Edit3,
  Home,
  LogIn,
  MapPin,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingCart,
  Star,
  Store,
  Tag,
  Trash2,
  User
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: "Porcoes" | "Combos" | "Bebidas";
  image: string;
  badge?: string;
};

type CartItem = Product & {
  quantity: number;
};

const products: Product[] = [
  {
    id: 1,
    name: "Porcao da Casa",
    description: "Batata, calabresa acebolada, frango em tiras e molho especial.",
    price: 42,
    category: "Porcoes",
    badge: "Mais pedida",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Frango Crocante",
    description: "Iscas de frango empanadas, sequinhas, com molho de alho.",
    price: 34,
    category: "Porcoes",
    image: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Calabresa Acebolada",
    description: "Calabresa fatiada na chapa, cebola dourada e farofa temperada.",
    price: 31,
    category: "Porcoes",
    image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Combo Adilson",
    description: "Porcao da Casa, refrigerante 2L e cupom para a proxima compra.",
    price: 58,
    category: "Combos",
    badge: "Combo",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Combo Retirada",
    description: "Frango crocante, batata e bebida lata para retirar no balcao.",
    price: 44,
    category: "Combos",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    name: "Refrigerante 2L",
    description: "Bebida gelada para acompanhar sua porcao.",
    price: 12,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=900&q=80"
  }
];

const orderStatuses = ["Recebido", "Em preparo", "Saiu para entrega", "Concluido"];

const operationItems: Array<{
  title: string;
  text: string;
  Icon: LucideIcon;
}> = [
  { title: "Novo pedido", text: "Enviar alerta automatico para WhatsApp", Icon: MessageCircle },
  { title: "Editar cardapio", text: "Produtos, fotos, precos e combos", Icon: Edit3 },
  { title: "Horarios", text: "Quarta a domingo, 16h as 23h", Icon: CalendarClock },
  { title: "Pagamentos", text: "Layout pronto, cobranca real depois", Icon: CreditCard }
];

const money = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function RestaurantApp() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [category, setCategory] = useState<"Todos" | Product["category"]>("Todos");
  const [query, setQuery] = useState("");
  const [deliveryMode, setDeliveryMode] = useState<"delivery" | "retirada">("delivery");
  const [coupon, setCoupon] = useState("");
  const [isLogged, setIsLogged] = useState(false);
  const [scheduled, setScheduled] = useState(false);
  const [activeStatus, setActiveStatus] = useState(1);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "Todos" || product.category === category;
    const matchesQuery = `${product.name} ${product.description}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount = coupon.trim().toUpperCase() === "ADILSON10" ? subtotal * 0.1 : 0;
  const deliveryFee = deliveryMode === "delivery" ? 0 : 0;
  const total = Math.max(subtotal + deliveryFee - discount, 0);
  const itemsCount = cart.reduce((totalItems, item) => totalItems + item.quantity, 0);
  const canCheckout = isLogged && subtotal >= 20 && cart.length > 0;

  const whatsappMessage = useMemo(() => {
    const lines = [
      "Ola, Restaurante do Adilson! Quero confirmar meu pedido:",
      ...cart.map((item) => `- ${item.quantity}x ${item.name} (${money(item.price * item.quantity)})`),
      `Tipo: ${deliveryMode === "delivery" ? "Delivery" : "Retirada"}`,
      scheduled ? "Pedido agendado: sim" : "Pedido agendado: nao",
      coupon ? `Cupom: ${coupon}` : "Cupom: nenhum",
      `Total: ${money(total)}`
    ];
    return `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [cart, coupon, deliveryMode, scheduled, total]);

  function addToCart(product: Product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(productId: number, amount: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-paper/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#cardapio" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded bg-ink text-cream">
              <Store size={22} />
            </span>
            <span>
              <strong className="block text-base leading-tight sm:text-lg">Restaurante do Adilson</strong>
              <span className="text-xs text-ink/65">Qua a dom, 16h as 23h</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {["Cardapio", "Pedidos", "Admin", "Contato"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded px-3 py-2 text-sm font-semibold text-ink/75 hover:bg-black/5"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsLogged((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded border border-black/10 bg-white text-ink shadow-sm"
              title={isLogged ? "Usuario logado" : "Entrar"}
            >
              {isLogged ? <User size={18} /> : <LogIn size={18} />}
            </button>
            <a
              href="#checkout"
              className="flex h-10 items-center gap-2 rounded bg-clay px-3 text-sm font-bold text-white shadow-sm"
            >
              <ShoppingCart size={18} />
              <span>{itemsCount}</span>
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-8 pt-6 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:pt-10">
        <div className="flex min-h-[420px] flex-col justify-end rounded bg-ink/72 p-5 text-white shadow-panel sm:p-8">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded bg-white/12 px-3 py-2 text-sm font-semibold backdrop-blur">
              <Clock size={16} /> Loja aberta no horario programado
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
              Porcoes quentes, combos e pedido sem complicacao.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/82 sm:text-lg">
              Escolha delivery ou retirada, aplique cupom, acompanhe o status e confirme pelo WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#cardapio" className="rounded bg-cream px-5 py-3 font-bold text-ink">
                Ver cardapio
              </a>
              <a href="#admin" className="rounded border border-white/30 px-5 py-3 font-bold text-white">
                Painel admin
              </a>
            </div>
          </div>
        </div>

        <aside className="grid content-between gap-4 rounded bg-paper p-5 shadow-panel">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black">Promos de hoje</h2>
              <Tag className="text-clay" />
            </div>
            <div className="mt-4 grid gap-3">
              {["ADILSON10: 10% off", "Retirada sem fila", "Pedido minimo R$ 20"].map((promo) => (
                <div key={promo} className="flex items-center justify-between rounded border border-black/10 bg-white p-3">
                  <span className="font-semibold">{promo}</span>
                  <ChevronRight size={18} />
                </div>
              ))}
            </div>
          </div>
          <div className="rounded bg-leaf p-4 text-white">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Bike size={18} /> Delivery e retirada
            </div>
            <p className="mt-2 text-sm text-white/82">
              Frete fica configuravel. Nesta primeira versao, o fluxo ja esta pronto para regras futuras.
            </p>
          </div>
        </aside>
      </section>

      <section id="cardapio" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase text-clay">Cardapio</p>
            <h2 className="text-3xl font-black sm:text-4xl">Porcoes e combos</h2>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="flex min-w-0 items-center gap-2 rounded border border-black/10 bg-white px-3 py-2">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar produto"
                className="w-full bg-transparent outline-none"
              />
            </label>
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {["Todos", "Porcoes", "Combos", "Bebidas"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item as typeof category)}
                  className={`whitespace-nowrap rounded px-4 py-2 text-sm font-bold ${
                    category === item ? "bg-ink text-white" : "border border-black/10 bg-white text-ink"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article key={product.id} className="overflow-hidden rounded bg-white shadow-sm ring-1 ring-black/8">
              <div className="relative h-48 overflow-hidden bg-black/5">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                {product.badge ? (
                  <span className="absolute left-3 top-3 rounded bg-cream px-3 py-1 text-xs font-black text-ink">
                    {product.badge}
                  </span>
                ) : null}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black">{product.name}</h3>
                    <p className="mt-1 min-h-12 text-sm leading-6 text-ink/65">{product.description}</p>
                  </div>
                  <strong className="whitespace-nowrap text-lg">{money(product.price)}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded bg-clay px-4 py-3 font-bold text-white"
                >
                  <Plus size={18} /> Adicionar
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="checkout" className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded bg-paper p-5 shadow-panel">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black">Carrinho</h2>
            <ShoppingCart className="text-clay" />
          </div>

          <div className="mt-4 grid gap-3">
            {cart.length === 0 ? (
              <p className="rounded border border-dashed border-black/20 p-4 text-sm text-ink/65">
                Seu carrinho esta vazio. Adicione uma porcao para testar o fluxo.
              </p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="grid grid-cols-[1fr_auto] gap-3 rounded border border-black/10 bg-white p-3">
                  <div>
                    <strong>{item.name}</strong>
                    <p className="text-sm text-ink/60">{money(item.price)} cada</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="grid h-8 w-8 place-items-center rounded bg-black/5" onClick={() => changeQuantity(item.id, -1)}>
                      {item.quantity === 1 ? <Trash2 size={15} /> : <Minus size={15} />}
                    </button>
                    <span className="w-6 text-center font-bold">{item.quantity}</span>
                    <button className="grid h-8 w-8 place-items-center rounded bg-black/5" onClick={() => changeQuantity(item.id, 1)}>
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded bg-ink p-5 text-white shadow-panel">
          <h2 className="text-2xl font-black">Finalizar pedido</h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setDeliveryMode("delivery")}
              className={`rounded border p-4 text-left ${deliveryMode === "delivery" ? "border-cream bg-white/12" : "border-white/18"}`}
            >
              <Bike className="mb-3" />
              <strong>Delivery</strong>
              <span className="mt-1 block text-sm text-white/70">Pedido minimo de R$ 20</span>
            </button>
            <button
              type="button"
              onClick={() => setDeliveryMode("retirada")}
              className={`rounded border p-4 text-left ${deliveryMode === "retirada" ? "border-cream bg-white/12" : "border-white/18"}`}
            >
              <PackageCheck className="mb-3" />
              <strong>Retirada</strong>
              <span className="mt-1 block text-sm text-white/70">Retire no local</span>
            </button>
          </div>

          <div className="mt-4 grid gap-3 rounded bg-white/8 p-4">
            <label className="flex items-center gap-2 text-sm font-bold">
              <input type="checkbox" checked={scheduled} onChange={(event) => setScheduled(event.target.checked)} />
              Agendar pedido
            </label>
            {scheduled ? (
              <div className="grid gap-2 sm:grid-cols-2">
                <input className="rounded border border-white/18 bg-white/10 px-3 py-2 outline-none" type="date" />
                <input className="rounded border border-white/18 bg-white/10 px-3 py-2 outline-none" type="time" />
              </div>
            ) : null}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
            <input
              value={coupon}
              onChange={(event) => setCoupon(event.target.value)}
              placeholder="Cupom. Ex: ADILSON10"
              className="rounded border border-white/18 bg-white/10 px-3 py-3 text-white outline-none placeholder:text-white/50"
            />
            <button type="button" className="rounded bg-cream px-4 py-3 font-bold text-ink">
              Aplicar
            </button>
          </div>

          <div className="mt-5 grid gap-2 border-t border-white/15 pt-4 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
            <div className="flex justify-between"><span>Desconto</span><strong>{money(discount)}</strong></div>
            <div className="flex justify-between"><span>Frete</span><strong>{deliveryFee === 0 ? "A definir" : money(deliveryFee)}</strong></div>
            <div className="flex justify-between text-lg"><span>Total</span><strong>{money(total)}</strong></div>
          </div>

          {!isLogged ? (
            <button
              type="button"
              onClick={() => setIsLogged(true)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded bg-white px-4 py-3 font-black text-ink"
            >
              <LogIn size={18} /> Entrar para finalizar
            </button>
          ) : (
            <a
              href={canCheckout ? whatsappMessage : "#cardapio"}
              className={`mt-5 flex w-full items-center justify-center gap-2 rounded px-4 py-3 font-black ${
                canCheckout ? "bg-leaf text-white" : "bg-white/20 text-white/55"
              }`}
            >
              <MessageCircle size={18} /> Confirmar pelo WhatsApp
            </a>
          )}
        </div>
      </section>

      <section id="pedidos" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="rounded bg-paper p-5 shadow-panel">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-clay">Meus pedidos</p>
              <h2 className="text-2xl font-black">Acompanhamento em tempo real</h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveStatus((status) => Math.min(status + 1, orderStatuses.length - 1))}
              className="rounded bg-ink px-4 py-3 font-bold text-white"
            >
              Avancar status
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            {orderStatuses.map((status, index) => (
              <div
                key={status}
                className={`rounded border p-4 ${
                  index <= activeStatus ? "border-leaf bg-leaf text-white" : "border-black/10 bg-white"
                }`}
              >
                <div className="mb-3 grid h-8 w-8 place-items-center rounded bg-white/18">
                  {index <= activeStatus ? <Check size={17} /> : <Clock size={17} />}
                </div>
                <strong>{status}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="admin" className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded bg-ink p-5 text-white shadow-panel">
          <p className="text-sm font-bold uppercase text-cream">Admin</p>
          <h2 className="mt-1 text-2xl font-black">Painel da loja</h2>
          <div className="mt-5 grid gap-3">
            {[
              ["Pedidos hoje", "8"],
              ["Faturamento simulado", money(318)],
              ["Cupons ativos", "ADILSON10"],
              ["Loja", "Fecha as 23h"]
            ].map(([label, value]) => (
              <div key={label} className="rounded border border-white/15 bg-white/8 p-4">
                <span className="text-sm text-white/65">{label}</span>
                <strong className="mt-1 block text-xl">{value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded bg-paper p-5 shadow-panel">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black">Operacao</h2>
            <Bell className="text-clay" />
          </div>
          <div className="mt-4 grid gap-3">
            {operationItems.map(({ title, text, Icon }) => (
              <div key={title} className="flex items-center gap-3 rounded border border-black/10 bg-white p-4">
                <span className="grid h-10 w-10 place-items-center rounded bg-cream text-clay">
                  <Icon size={19} />
                </span>
                <span>
                  <strong className="block">{title}</strong>
                  <span className="text-sm text-ink/60">{text}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-4 rounded bg-paper p-5 shadow-panel lg:grid-cols-3">
          <div className="flex gap-3">
            <MapPin className="text-clay" />
            <div>
              <strong>Localizacao</strong>
              <p className="text-sm text-ink/65">Endereco da loja a definir no painel.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Home className="text-clay" />
            <div>
              <strong>Retirada no local</strong>
              <p className="text-sm text-ink/65">Cliente escolhe retirada no checkout.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Star className="text-clay" />
            <div>
              <strong>Avaliacoes</strong>
              <p className="text-sm text-ink/65">Depoimentos entram quando a loja tiver clientes.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
