'use client'

import { Clock, Heart, Shield, Target, CheckCircle, Play, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function ControleTotalLanding() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const scrollToCheckout = () => {
    document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-900 to-black text-white font-inter">
      {/* HEADER / HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border border-blue-500/20 rounded-full"></div>
          <div className="absolute bottom-40 right-20 w-24 h-24 border border-blue-400/20 rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-blue-300/20 rounded-full"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-geist-sans font-bold leading-tight mb-8">
            Você está <span className="text-blue-400">cansado</span> de perder o controle e se sentir <span className="text-blue-400">envergonhado</span>?
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Descubra o método discreto que está ajudando milhares de homens a recuperar o domínio e a confiança.
          </p>
          
          <button 
            onClick={scrollToCheckout}
            className="group bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-8 py-4 md:px-12 md:py-6 rounded-full text-lg md:text-xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-blue-500/25"
          >
            Quero recuperar o controle agora
            <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* SEÇÃO DE DOR / IDENTIFICAÇÃO */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-geist-sans font-bold mb-12 text-blue-400">
            Você tenta se controlar, mas seu corpo não obedece?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="space-y-8 text-left">
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  A cada tentativa frustrada, vem a vergonha.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <Heart className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  A cada olhar decepcionado, a sensação de impotência.
                </p>
              </div>
            </div>
            
            <div className="space-y-8 text-left">
              <div className="flex items-start space-x-4">
                <Target className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  Você quer aproveitar o momento, mas termina antes mesmo de começar.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <Shield className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  E por mais que tente, parece que o controle escapa das suas mãos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VSL - VÍDEO DE VENDAS */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-geist-sans font-bold mb-8">
            Assista e entenda o que está te <span className="text-blue-400">impedindo</span> de ter controle.
          </h2>
          
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Em poucos minutos, descubra o que causa a perda de controle e como homens comuns estão revertendo isso.
          </p>
          
          <div className="relative bg-slate-800 rounded-2xl p-8 mb-8 max-w-3xl mx-auto">
            {!isVideoPlaying ? (
              <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center cursor-pointer group" onClick={() => setIsVideoPlaying(true)}>
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-blue-400 transition-colors">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                  <p className="text-gray-300 text-lg">Clique para assistir o vídeo</p>
                </div>
              </div>
            ) : (
              <div className="aspect-video bg-slate-700 rounded-xl flex items-center justify-center">
                <p className="text-gray-400">Incorpore seu vídeo aqui (YouTube, Vimeo, etc.)</p>
              </div>
            )}
          </div>
          
          <button 
            onClick={scrollToCheckout}
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 transform hover:scale-105"
          >
            Quero aprender agora
          </button>
        </div>
      </section>

      {/* SEÇÃO DE SOLUÇÃO */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-geist-sans font-bold mb-8">
              <span className="text-blue-400">Controle Total</span> — o passo a passo para dominar seu corpo e durar o tempo que quiser.
            </h2>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Nada de remédios ou promessas milagrosas.<br />
              Apenas técnicas práticas e exercícios simples que devolvem o controle e a confiança.<br />
              Feito para homens reais, com linguagem direta e sem enrolação.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 p-8 rounded-2xl text-center hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-geist-sans font-bold mb-4">Controle físico e mental</h3>
              <p className="text-gray-300">Técnicas comprovadas para dominar sua resposta física e mental.</p>
            </div>
            
            <div className="bg-slate-800/50 p-8 rounded-2xl text-center hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-geist-sans font-bold mb-4">Reduza a ansiedade</h3>
              <p className="text-gray-300">Elimine a pressão e a ansiedade que sabotam seu desempenho.</p>
            </div>
            
            <div className="bg-slate-800/50 p-8 rounded-2xl text-center hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-geist-sans font-bold mb-4">Volte a dominar o ritmo</h3>
              <p className="text-gray-300">Recupere o controle total sobre seu tempo e intensidade.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO DE PROVA SOCIAL */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-geist-sans font-bold mb-8">
              Homens reais. <span className="text-blue-400">Resultados reais.</span>
            </h2>
            <p className="text-xl text-gray-300">
              Mais de 4.000 homens já aplicaram o método e recuperaram o controle.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/30 p-8 rounded-2xl border border-slate-700/50">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <CheckCircle key={i} className="w-5 h-5 text-blue-400 mr-1" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">
                "Achei que fosse impossível mudar. Em 2 semanas, tudo mudou."
              </p>
              <p className="text-blue-400 font-bold">— Carlos M., 36 anos</p>
            </div>
            
            <div className="bg-slate-800/30 p-8 rounded-2xl border border-slate-700/50">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <CheckCircle key={i} className="w-5 h-5 text-blue-400 mr-1" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">
                "Pela primeira vez, consegui me controlar totalmente."
              </p>
              <p className="text-blue-400 font-bold">— João R., 29 anos</p>
            </div>
            
            <div className="bg-slate-800/30 p-8 rounded-2xl border border-slate-700/50">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <CheckCircle key={i} className="w-5 h-5 text-blue-400 mr-1" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">
                "Foi o melhor investimento que já fiz. Discreto e eficiente."
              </p>
              <p className="text-blue-400 font-bold">— Fábio S., 41 anos</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO DE OFERTA / CHECKOUT */}
      <section id="checkout" className="py-20 px-4 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-geist-sans font-bold mb-12">
            Liberar acesso <span className="text-blue-400">agora</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
            Você pode continuar convivendo com a frustração…<br />
            ou pode hoje mesmo aprender a assumir o controle total.
          </p>
          
          <div className="bg-slate-800/50 p-8 md:p-12 rounded-2xl border-2 border-blue-500/30 mb-8 max-w-2xl mx-auto">
            <div className="text-center">
              <p className="text-gray-400 text-lg mb-4">Acesso imediato por apenas</p>
              <div className="text-5xl md:text-6xl font-geist-sans font-bold text-blue-400 mb-8">
                R$ 29,99
              </div>
              
              <button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-8 py-6 rounded-full text-xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-blue-500/25 mb-6">
                Quero ter o controle agora
              </button>
              
              <p className="text-gray-400 text-sm">
                Conteúdo 100% confidencial e seguro. Pagamento protegido.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="py-12 px-4 bg-black border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center text-gray-400">
          <p className="mb-4">Este conteúdo é educativo. Resultados variam conforme cada pessoa.</p>
          <p>© Controle Total — Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}