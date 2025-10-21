import React from 'react';
import { ShoppingCart, User, Search, Gift, Snowflake, Sparkles, Heart, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const Home = () => {
  const categories = [
    { name: 'Decorações', icon: Sparkles },
    { name: 'Presentes', icon: Gift },
    { name: 'Roupas', icon: Star },
    { name: 'Favoritos', icon: Heart }
  ];

  const products = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    name: `Produto de Natal ${i + 1}`,
    price: (Math.random() * 100 + 20).toFixed(2),
    oldPrice: (Math.random() * 150 + 50).toFixed(2)
  }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-green-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-4 border-red-600 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Snowflake className="w-10 h-10 text-red-600 animate-spin-slow" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">
                Natal Shop
              </h1>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Início</a>
              <a href="#" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Produtos</a>
              <a href="#" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Ofertas</a>
              <a href="#" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Contato</a>
            </nav>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="hover:bg-red-50">
                <Search className="w-5 h-5 text-gray-600" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-red-50">
                <User className="w-5 h-5 text-gray-600" />
              </Button>
              <Button variant="ghost" size="icon" className="relative hover:bg-red-50">
                <ShoppingCart className="w-5 h-5 text-gray-600" />
                <Badge className="absolute -top-2 -right-2 bg-red-600 text-white border-2 border-white">
                  0
                </Badge>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-100 via-white to-green-100 opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white px-6 py-2 rounded-full shadow-md mb-6 border-2 border-red-200">
              <Sparkles className="w-5 h-5 text-red-600" />
              <span className="text-red-600 font-semibold">Ofertas Especiais de Natal</span>
            </div>
            
            <h2 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-red-600">Magia</span> do Natal
              <br />
              <span className="text-green-600">Em Cada</span> Detalhe
            </h2>
            
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Descubra presentes perfeitos e decorações encantadoras para tornar seu Natal inesquecível
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                Ver Ofertas
                <Gift className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                Explorar Produtos
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-red-200 opacity-20">
          <Snowflake className="w-24 h-24 animate-spin-slow" />
        </div>
        <div className="absolute bottom-10 right-10 text-green-200 opacity-20">
          <Snowflake className="w-32 h-32 animate-spin-slow" />
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Categorias <span className="text-red-600">Especiais</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card 
                  key={index} 
                  className="p-8 text-center hover:shadow-2xl transition-all duration-300 cursor-pointer group border-2 hover:border-red-300 bg-gradient-to-br from-white to-red-50/30"
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-red-100 to-green-100 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-10 h-10 text-red-600 group-hover:text-green-600 transition-colors" />
                  </div>
                  <h4 className="font-semibold text-lg text-gray-800">{category.name}</h4>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-gradient-to-b from-green-50/30 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4 text-gray-800">
              Produtos em <span className="text-green-600">Destaque</span>
            </h3>
            <p className="text-gray-600 text-lg">Seleção especial para você</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Card 
                key={product.id} 
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 group border-2 hover:border-green-300 bg-white"
              >
                {/* Product Image Placeholder */}
                <div className="aspect-square bg-gradient-to-br from-red-100 via-white to-green-100 flex items-center justify-center relative overflow-hidden">
                  <Gift className="w-24 h-24 text-red-300 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300" />
                  <Badge className="absolute top-3 right-3 bg-red-600 text-white">
                    -20%
                  </Badge>
                </div>
                
                <div className="p-5">
                  <h4 className="font-semibold text-lg mb-2 text-gray-800 group-hover:text-red-600 transition-colors">
                    {product.name}
                  </h4>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-bold text-green-600">
                      R$ {product.price}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      R$ {product.oldPrice}
                    </span>
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-full shadow-md hover:shadow-lg transition-all">
                    Adicionar ao Carrinho
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-red-600 via-red-700 to-green-700">
        <div className="container mx-auto px-4 text-center">
          <Snowflake className="w-16 h-16 text-white/30 mx-auto mb-6 animate-spin-slow" />
          <h3 className="text-4xl font-bold text-white mb-4">
            Fique por dentro das ofertas!
          </h3>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Inscreva-se para receber promoções exclusivas e novidades de Natal
          </p>
          
          <div className="max-w-md mx-auto flex gap-3">
            <input 
              type="email" 
              placeholder="Seu melhor e-mail"
              className="flex-1 px-6 py-4 rounded-full border-2 border-white/30 bg-white/10 text-white placeholder:text-white/60 backdrop-blur-sm focus:outline-none focus:border-white"
            />
            <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105">
              Inscrever
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white py-16 border-t-4 border-red-600">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Snowflake className="w-10 h-10 text-red-500" />
                <h4 className="text-2xl font-bold">Natal Shop</h4>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Tornando seu Natal mais especial com produtos selecionados e ofertas incríveis.
              </p>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-4 text-red-400">Atendimento</h5>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Trocas e Devoluções</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Rastreamento</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Fale Conosco</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-4 text-green-400">Institucional</h5>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Trabalhe Conosco</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Políticas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-4 text-red-400">Formas de Pagamento</h5>
              <p className="text-gray-400 mb-4">Aceitamos todos os cartões e PIX</p>
              <div className="flex flex-wrap gap-2">
                <div className="w-12 h-8 bg-white/10 rounded border border-white/20"></div>
                <div className="w-12 h-8 bg-white/10 rounded border border-white/20"></div>
                <div className="w-12 h-8 bg-white/10 rounded border border-white/20"></div>
                <div className="w-12 h-8 bg-white/10 rounded border border-white/20"></div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Natal Shop. Todos os direitos reservados. Feito com ❤️ para o Natal.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;