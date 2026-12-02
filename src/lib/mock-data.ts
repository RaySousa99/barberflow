export const services = [
  {
    id: 1,
    name: 'Corte de Cabelo',
    price: 50.00,
    duration_minutes: 45,
    description: "Modelagem de cabelo profissional para um visual moderno e elegante."
  },
  {
    id: 2,
    name: 'Barba Terapia',
    price: 40.00,
    duration_minutes: 30,
    description: "Cuidado completo para sua barba, com toalha quente e massagem."
  },
  {
    id: 3,
    name: 'Cabelo + Barba',
    price: 80.00,
    duration_minutes: 60,
    description: "O pacote completo para um visual impecável."
  },
];

export const mockCombos = [
  { id: 'c1', name: 'Hidratação', price: 20.00, active: true },
  { id: 'c2', name: 'Pezinho', price: 10.00, active: true },
  { id: 'c3', name: 'Sobrancelha', price: 15.00, active: true },
];

export const products = [
  {
    id: 1,
    name: 'Pomada Modeladora',
    price: 35.00,
    category: "pomada",
    image_url: "https://images.unsplash.com/photo-1614587113639-67c78332bb39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxoYWlyJTIwcG9tYWRlfGVufDB8fHx8MTc2ODkyOTQzMHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    name: 'Óleo para Barba',
    price: 45.00,
    category: "barba",
    image_url: "https://images.unsplash.com/photo-1673350963924-cb4267d9b6eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxiZWFyZCUyMG9pbHxlbnwwfHx8fDE3NjkwNDA1Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    name: 'Pente de Madeira',
    price: 25.00,
    category: "acessorio",
    image_url: "https://images.unsplash.com/photo-1634082983637-c1382c567945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb21ifGVufDB8fHx8MTc2OTA0MDUyOXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
];

export const mockCoupons = [
  {
    id: 'cup1',
    code: 'BEMVINDO10',
    discount_type: 'percentage',
    discount_value: 10,
    min_purchase: 0,
    max_uses: 100,
    used_count: 45,
    valid_from: '2024-01-01',
    valid_until: '2024-12-31',
    active: true
  },
  {
    id: 'cup2',
    code: 'MEUCORTE',
    discount_type: 'fixed',
    discount_value: 15.00,
    min_purchase: 50.00,
    max_uses: 50,
    used_count: 12,
    valid_from: '2024-02-01',
    valid_until: '2024-06-30',
    active: true
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'João Silva',
    rating: 5,
    comment: 'Melhor barbearia da cidade! Atendimento impecável e profissionais excelentes.',
    avatar: 'https://picsum.photos/seed/joao/100/100',
  },
  {
    id: 2,
    name: 'Carlos Pereira',
    rating: 5,
    comment: 'O ambiente é incrível e o resultado sempre supera as expectativas. Recomendo!',
    avatar: 'https://picsum.photos/seed/carlos/100/100',
  },
  {
    id: 3,
    name: 'Pedro Almeida',
    rating: 5,
    comment: 'Agendamento fácil e rápido pelo site. O corte ficou exatamente como eu queria.',
    avatar: 'https://picsum.photos/seed/pedro/100/100',
  },
];

export const mockAppointments = [
    { 
        id: 1,
        client_id: "cl1",
        client_name: "Carlos Silva",
        client_code: "CLI-CARSIL",
        client_phone: "(11) 98888-7777",
        date: "2024-07-27", 
        time: '14:30', 
        status: 'confirmed', 
        total: 50.00,
        service_name: "Corte de Cabelo",
        combo_name: null,
        combo_id: null,
        payment_method: "card"
    },
    { 
        id: 2,
        client_id: "cl2",
        client_name: "Marcos Rocha",
        client_code: "CLI-MARROC",
        client_phone: "(11) 97777-6666",
        date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split("T")[0],
        time: '11:00',
        status: 'confirmed',
        total: 80.00,
        service_name: "Cabelo + Barba",
        combo_name: null,
        combo_id: null,
        payment_method: "pix"
    },
    { 
        id: 3,
        client_id: "cl3",
        client_name: "Lucas Pereira",
        client_code: "CLI-LUCPER",
        client_phone: "(11) 96666-5555",
        date: "2024-07-20", 
        time: '10:00', 
        status: 'completed', 
        total: 80.00,
        service_name: "Cabelo + Barba",
        combo_name: "Hidratação",
        combo_id: "c1",
        payment_method: "card"
    },
    { 
        id: 4,
        client_id: "cl1",
        client_name: "Carlos Silva",
        client_code: "CLI-CARSIL",
        client_phone: "(11) 98888-7777",
        date: "2024-06-15", 
        time: '11:00', 
        status: 'completed', 
        total: 40.00,
        service_name: "Barba Terapia",
        combo_name: null,
        combo_id: null,
        payment_method: "pix"
    },
    {
        id: 5,
        client_id: "cl4",
        client_name: "Fernando Alves",
        client_code: "CLI-FERALV",
        client_phone: "(11) 95555-4444",
        date: "2024-07-10",
        time: '16:00',
        status: 'cancelled',
        total: 50.00,
        service_name: "Corte de Cabelo",
        combo_name: null,
        combo_id: null,
        payment_method: null
    },
    {
        id: 6,
        client_id: "cl5",
        client_name: "Rafael Souza",
        client_code: "CLI-RAFSOU",
        client_phone: "(11) 94444-3333",
        date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split("T")[0],
        time: '09:00',
        status: 'awaiting_payment',
        total: 50.00,
        service_name: "Corte de Cabelo",
        combo_name: null,
        combo_id: null,
        payment_method: null
    },
    { 
        id: 7,
        client_id: "cl1",
        client_name: "Carlos Silva",
        client_code: "CLI-CARSIL",
        client_phone: "(11) 98888-7777",
        date: new Date().toISOString().split("T")[0], 
        time: '15:00', 
        status: 'confirmed', 
        total: 50.00,
        service_name: "Corte de Cabelo",
        combo_name: null,
        combo_id: null,
        payment_method: "card"
    },
    { 
        id: 8,
        client_id: "cl7",
        client_name: "Thiago Lima",
        client_code: "CLI-THILIM",
        client_phone: "(11) 92222-1111",
        date: new Date().toISOString().split("T")[0], 
        time: '16:30', 
        status: 'awaiting_payment', 
        total: 80.00,
        service_name: "Cabelo + Barba",
        combo_name: null,
        combo_id: null,
        payment_method: null
    }
];

export const mockOrders = [
  {
    id: "ORD-982134",
    client_name: "Carlos Silva",
    client_phone: "(11) 98888-7777",
    date: "2024-07-15T14:30:00Z",
    total: 105.00,
    status: "delivered",
    shipping: "delivery",
    address: "Rua das Palmeiras, 450 - Apto 22, Jardim Paulista - São Paulo/SP",
    items: [
      { name: "Pomada Modeladora", quantity: 2, price: 35.00 },
      { name: "Pente de Madeira", quantity: 1, price: 35.00 }
    ]
  },
  {
    id: "ORD-123456",
    client_name: "Marcos Rocha",
    client_phone: "(11) 97777-6666",
    date: "2024-07-25T10:00:00Z",
    total: 45.00,
    status: "processing",
    shipping: "pickup",
    address: null,
    items: [
      { name: "Óleo para Barba", quantity: 1, price: 45.00 }
    ]
  },
  {
    id: "ORD-778899",
    client_name: "Lucas Pereira",
    client_phone: "(11) 96666-5555",
    date: "2024-07-26T16:15:00Z",
    total: 35.00,
    status: "shipped",
    shipping: "delivery",
    address: "Av. Brasil, 1200 - Bloco C, Centro - São Paulo/SP",
    items: [
      { name: "Pomada Modeladora", quantity: 1, price: 35.00 }
    ]
  }
];
