import { Phone, Shield, Heart, AlertTriangle, MapPin, Clock, Users } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-purple-900 text-white py-4 px-4 lg:px-6">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8" />
            <h1 className="text-xl font-bold">Rede de Proteção - Tubarão/SC</h1>
          </div>
          <nav className="hidden md:flex gap-6">
            <Link href="#sobre" className="hover:underline">
              O que é
            </Link>
            <Link href="#sinais" className="hover:underline">
              Sinais
            </Link>
            <Link href="#denunciar" className="hover:underline">
              Como Denunciar
            </Link>
            <Link href="#apoio" className="hover:underline">
              Apoio
            </Link>
          </nav>
        </div>
      </header>

      {/* Emergency Banner */}
      <div className="bg-red-600 text-white py-3 px-4">
        <div className="container mx-auto text-center">
          <p className="font-semibold">
            🚨 EMERGÊNCIA: Ligue 190 (Polícia Militar) ou 180 (Central de Atendimento à Mulher)
          </p>
        </div>
      </div>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 opacity-30">
            <div
              className="w-full h-full bg-repeat"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            ></div>
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 text-white">
                <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                  Quebre o <span className="text-pink-300">Silêncio</span>
                </h2>
                <p className="text-xl text-purple-100 leading-relaxed">
                  A violência doméstica não é normal. Você não está sozinha. Em Tubarão/SC, existem pessoas e
                  instituições prontas para ajudar você a reconstruir sua vida.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-pink-600 hover:bg-pink-700 text-white shadow-lg transform hover:scale-105 transition-all"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Buscar Ajuda Agora
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white hover:text-purple-900 transition-all bg-transparent"
                  >
                    Saiba Mais
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 rounded-2xl blur-3xl opacity-30 transform rotate-6"></div>
                <Image
                  src="/images/nao-esta-sozinha.jpg"
                  alt="Duas pessoas de mãos dadas representando apoio e solidariedade"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl relative z-10 transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </section>

        {/* O que é Violência Doméstica */}
        <section id="sobre" className="py-20 bg-gradient-to-br from-white via-purple-50 to-pink-50 relative">
          <div className="absolute inset-0 opacity-50">
            <div
              className="w-full h-full bg-repeat"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' fill='%23e879f9' fillOpacity='0.05' fillRule='evenodd'/%3E%3C/svg%3E")`,
              }}
            ></div>
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">O que é Violência Doméstica?</h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                A violência doméstica é qualquer ação ou omissão que cause morte, lesão, sofrimento físico, sexual ou
                psicológico e dano moral ou patrimonial.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="border-l-4 border-l-red-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-red-700 flex items-center gap-3 text-lg">
                    <div className="p-2 bg-red-100 rounded-full">
                      <AlertTriangle className="h-6 w-6" />
                    </div>
                    Física
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    Tapas, socos, chutes, queimaduras, cortes e qualquer agressão que cause lesão corporal.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-orange-700 flex items-center gap-3 text-lg">
                    <div className="p-2 bg-orange-100 rounded-full">
                      <Heart className="h-6 w-6" />
                    </div>
                    Psicológica
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    Humilhações, ameaças, chantagem, isolamento social, controle excessivo.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-purple-700 flex items-center gap-3 text-lg">
                    <div className="p-2 bg-purple-100 rounded-full">
                      <Shield className="h-6 w-6" />
                    </div>
                    Sexual
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    Forçar relações sexuais, impedir uso de métodos contraceptivos.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-blue-700 flex items-center gap-3 text-lg">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <Users className="h-6 w-6" />
                    </div>
                    Patrimonial
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    Controlar dinheiro, destruir documentos, impedir de trabalhar.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Sinais de Alerta */}
        <section
          id="sinais"
          className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20">
            <div
              className="w-full h-full bg-repeat"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            ></div>
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur-3xl opacity-30 transform -rotate-6"></div>
                <Image
                  src="/images/sinais-ameaca.jpg"
                  alt="Situação representando sinais de alerta de violência doméstica"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl relative z-10"
                />
              </div>
              <div className="space-y-8">
                <h2 className="text-4xl font-bold mb-8">Reconheça os Sinais</h2>
                <div className="space-y-6">
                  {[
                    "Isolamento de familiares e amigos",
                    "Controle excessivo sobre atividades, roupas ou dinheiro",
                    "Ciúmes excessivos e possessividade",
                    "Ameaças constantes e intimidação",
                    "Humilhações em público ou privado",
                    "Lesões físicas frequentes com explicações duvidosas",
                  ].map((sinal, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all"
                    >
                      <div className="w-3 h-3 bg-pink-400 rounded-full mt-2 flex-shrink-0 animate-pulse"></div>
                      <p className="text-purple-100 leading-relaxed">{sinal}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Como Denunciar */}
        <section id="denunciar" className="py-20 bg-gradient-to-br from-white via-blue-50 to-purple-50 relative">
          <div className="absolute inset-0 opacity-30">
            <div
              className="w-full h-full bg-repeat"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%236366f1' fillOpacity='0.05' fillRule='evenodd'%3E%3Cpath d='M20 20c0 4.4-3.6 8-8 8s-8-3.6-8-8 3.6-8 8-8 8 3.6 8 8zm0-20c0 4.4-3.6 8-8 8s-8-3.6-8-8 3.6-8 8-8 8 3.6 8 8zm20 0c0 4.4-3.6 8-8 8s-8-3.6-8-8 3.6-8 8-8 8 3.6 8 8zm0 20c0 4.4-3.6 8-8 8s-8-3.6-8-8 3.6-8 8-8 8 3.6 8 8z'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            ></div>
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Como Denunciar em Tubarão/SC</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Existem várias formas de buscar ajuda e fazer a denúncia. Você não precisa ter provas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader className="pb-4">
                  <CardTitle className="text-red-700 flex items-center gap-3 text-xl">
                    <div className="p-3 bg-red-200 rounded-full">
                      <Phone className="h-6 w-6" />
                    </div>
                    Emergência
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-red-600 text-white rounded-lg">
                    <p className="font-bold text-3xl">190</p>
                    <p className="text-sm">Polícia Militar - 24 horas</p>
                  </div>
                  <div className="text-center p-4 bg-red-600 text-white rounded-lg">
                    <p className="font-bold text-3xl">180</p>
                    <p className="text-sm">Central de Atendimento à Mulher - 24 horas</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <MapPin className="h-5 w-5" />
                    Delegacia da Mulher
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-gray-600">
                    <strong>Endereço:</strong> Rua Lauro Müller, 120 - Centro
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Telefone:</strong> (48) 3626-8350
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Horário:</strong> Segunda a sexta, 8h às 18h
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Shield className="h-5 w-5" />
                    Ministério Público
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-gray-600">
                    <strong>Endereço:</strong> Rua Tenente Ary Rauen, 41 - Centro
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Telefone:</strong> (48) 3626-6600
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Horário:</strong> Segunda a sexta, 8h às 12h e 13h às 17h
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Users className="h-5 w-5" />
                    CREAS Tubarão
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-gray-600">
                    <strong>Endereço:</strong> Rua Altamiro Guimarães, 300 - Dehon
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Telefone:</strong> (48) 3626-0644
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Horário:</strong> Segunda a sexta, 7h às 17h
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Heart className="h-5 w-5" />
                    Casa da Mulher
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-gray-600">
                    <strong>Endereço:</strong> Rua Marcolino Martins Cabral, 2123 - Fábio Silva
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Telefone:</strong> (48) 3626-0123
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Horário:</strong> Segunda a sexta, 8h às 17h
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Clock className="h-5 w-5" />
                    Disque 100
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="font-semibold text-2xl text-purple-600">100</p>
                  <p className="text-sm text-gray-600">Disque Direitos Humanos</p>
                  <p className="text-sm text-gray-600">Funciona 24 horas, todos os dias</p>
                  <p className="text-sm text-gray-600">Ligação gratuita</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Rede de Apoio */}
        <section id="apoio" className="py-16 bg-purple-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Rede de Apoio em Tubarão</h2>
              <p className="text-lg text-gray-600">
                Além da denúncia, existem serviços de apoio psicológico, jurídico e social.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Apoio Psicológico</CardTitle>
                  <CardDescription>Atendimento especializado para vítimas de violência</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-semibold">CAPS - Centro de Atenção Psicossocial</p>
                    <p className="text-sm text-gray-600">Rua Coronel Collaço, 32 - Centro</p>
                    <p className="text-sm text-gray-600">Telefone: (48) 3626-0200</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="font-semibold">Centro de Valorização da Vida (CVV)</p>
                    <p className="text-sm text-gray-600">Telefone: 188 (24 horas)</p>
                    <p className="text-sm text-gray-600">Apoio emocional e prevenção do suicídio</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Apoio Jurídico</CardTitle>
                  <CardDescription>Orientação legal gratuita</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-semibold">Defensoria Pública</p>
                    <p className="text-sm text-gray-600">Rua Marcolino Martins Cabral, 1355 - Centro</p>
                    <p className="text-sm text-gray-600">Telefone: (48) 3251-4600</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="font-semibold">OAB - Ordem dos Advogados do Brasil</p>
                    <p className="text-sm text-gray-600">Rua Lauro Müller, 32 - Centro</p>
                    <p className="text-sm text-gray-600">Telefone: (48) 3626-1234</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Informações Importantes */}
        <section className="py-20 bg-gradient-to-br from-purple-900 via-pink-900 to-purple-800 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div
              className="w-full h-full bg-repeat"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Cpath d='M96 95h4v1h-4v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            ></div>
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-8">
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">Lembre-se:</h2>
                <div className="grid md:grid-cols-3 gap-6 text-sm">
                  <div className="space-y-2">
                    <Shield className="h-8 w-8 mx-auto" />
                    <p className="font-semibold">Você não tem culpa</p>
                    <p>A violência nunca é justificável</p>
                  </div>
                  <div className="space-y-2">
                    <Heart className="h-8 w-8 mx-auto" />
                    <p className="font-semibold">Você não está sozinha</p>
                    <p>Existem pessoas prontas para ajudar</p>
                  </div>
                  <div className="space-y-2">
                    <Users className="h-8 w-8 mx-auto" />
                    <p className="font-semibold">Você merece respeito</p>
                    <p>Toda pessoa tem direito a uma vida sem violência</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Shield className="h-6 w-6" />
              <span className="font-semibold">Rede de Proteção - Tubarão/SC</span>
            </div>
            <p className="text-sm text-gray-400">
              Este site foi criado para informar e apoiar vítimas de violência doméstica em Tubarão, Santa Catarina.
            </p>
            <div className="flex justify-center gap-6 text-sm">
              <span>🚨 Emergência: 190 ou 180</span>
              <span>📞 Disque 100</span>
            </div>
            <p className="text-xs text-gray-500">
              © 2024 - Informações baseadas em dados públicos. Em caso de emergência, procure ajuda imediatamente.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
