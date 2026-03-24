// Service to handle news and financial data fetching
const MOCK_NEWS = [
  {
    category: 'Economía Mundial',
    title: 'La Reserva Federal mantiene las tasas de interés ante una inflación persistente',
    description: 'El Comité Federal de Mercado Abierto decidió unánimemente mantener el rango de la tasa de fondos federales entre 5.25% y 5.50%.',
    time: 'Hace 45 min',
    image: 'https://images.unsplash.com/photo-1611974717482-995968516e87?q=80&w=500&auto=format&fit=crop',
    isLarge: true
  },
  {
    category: 'Merval Argentina',
    title: 'El Merval alcanza niveles récord tras el anuncio de superávit fiscal',
    description: 'Las acciones energéticas y bancarias lideran la suba en la Bolsa de Comercio de Buenos Aires.',
    time: 'Hace 1 hora',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=500&auto=format&fit=crop'
  },
  {
    category: 'Geopolítica',
    title: 'Escalada de tensiones en el Mar Rojo afecta las rutas comerciales globales',
    description: 'Los fletes marítimos se encarecen un 20% debido al desvío de buques por el Cabo de Buena Esperanza.',
    time: 'Hace 2 horas',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=500&auto=format&fit=crop'
  },
  {
    category: 'Metales & Petróleo',
    title: 'El Oro toca máximos históricos impulsado por la demanda de refugio seguro',
    description: 'La incertidumbre geopolítica y las compras de bancos centrales llevan la onza por encima de los US$ 2.200.',
    time: 'Hace 3 horas',
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=500&auto=format&fit=crop'
  }
];

const MOCK_TICKER = [
  { symbol: 'MERVAL', price: '1.245.890', change: 2.15, label: 'Argentina' },
  { symbol: 'NASDAQ', price: '16.428,20', change: 0.85, label: 'Tech' },
  { symbol: 'DX', price: '104,20', change: -0.12, label: 'Dólar Índ.' },
  { symbol: 'XAU/USD', price: '2.185,40', change: 1.10, label: 'Oro' },
  { symbol: 'BRENT', price: '86,45', change: -0.45, label: 'Petróleo' },
];

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export const getNews = async (category = 'all') => {
  if (!API_KEY || API_KEY === 'your_news_api_key_here') {
    console.warn("News API Key missing. Using mock data.");
    await new Promise(resolve => setTimeout(resolve, 800));
    if (category === 'all') return MOCK_NEWS;
    return MOCK_NEWS.filter(n => n.category.toLowerCase().includes(category.toLowerCase()));
  }

  try {
    const query = category === 'all' ? 'financial market Argentina' : `${category} Argentina`;
    const response = await fetch(`https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&apiKey=${API_KEY}&language=es`);
    const data = await response.json();
    
    if (data.status === 'ok') {
      return data.articles.map(article => ({
        category: category === 'all' ? 'Finanzas' : category,
        title: article.title,
        description: article.description,
        time: new Date(article.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        image: article.urlToImage || 'https://images.unsplash.com/photo-1611974717482-995968516e87?q=80&w=500&auto=format&fit=crop',
        isLarge: false // We can randomize this if needed
      }));
    }
  } catch (error) {
    console.error("Error fetching news:", error);
  }
  
  return MOCK_NEWS;
};

export const getTickerData = async () => {
  // In a real app, you'd fetch this from something like Alpha Vantage or Yahoo Finance
  // For now, we'll keep the mock data but set it up for easy integration
  await new Promise(resolve => setTimeout(resolve, 500));
  return MOCK_TICKER;
};
