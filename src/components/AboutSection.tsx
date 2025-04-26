import React from 'react';
import { Award, Clock, Users, Truck } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Sobre o Tasty Bites</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Desde 2010, servimos as melhores refeições com ingredientes frescos e de qualidade. 
            Nossa missão é proporcionar uma experiência gastronômica única para nossos clientes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <Award className="w-12 h-12 text-red-800 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Qualidade Premium</h3>
            <p className="text-gray-600">
              Ingredientes selecionados e receitas exclusivas para o melhor sabor
            </p>
          </div>

          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <Clock className="w-12 h-12 text-red-800 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Entrega Rápida</h3>
            <p className="text-gray-600">
              Seu pedido entregue com rapidez e segurança
            </p>
          </div>

          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <Users className="w-12 h-12 text-red-800 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Clientes Satisfeitos</h3>
            <p className="text-gray-600">
              Milhares de clientes satisfeitos com nossos produtos
            </p>
          </div>

          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <Truck className="w-12 h-12 text-red-800 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Entrega Própria</h3>
            <p className="text-gray-600">
              Sistema de entrega próprio para melhor atendimento
            </p>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Nossa Equipe" 
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">Nossa História</h3>
            <p className="text-gray-600 mb-6">
              O Tasty Bites nasceu da paixão por comida de qualidade e do desejo de proporcionar 
              momentos especiais através de sabores únicos. Nossa jornada começou em uma pequena 
              cozinha e hoje somos referência em delivery de comida gourmet.
            </p>
            <p className="text-gray-600">
              Com uma equipe dedicada e processos rigorosos de qualidade, garantimos que cada 
              pedido seja preparado com o mesmo cuidado e atenção do primeiro dia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;