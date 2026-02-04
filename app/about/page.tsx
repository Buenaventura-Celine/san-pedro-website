"use client";


import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <>
      <Header />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-800 via-green-700 to-green-900 text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">About San Pedro City</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">Laguna&apos;s Gateway to Metro Manila</p>
        </div>
      </section>

      {/* City Overview Section */}
      <section className="relative py-16 md:py-24 bg-gray-900 text-white overflow-hidden min-h-[80vh] flex items-center">
        <div className="absolute inset-0 opacity-40">
          <Image
            src="/images/san-pedro-city-hall.webp"
            alt="San Pedro City Hall"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/65 to-green-800/65" />
        <div className="container mx-auto px-4 relative z-10 pb-32 md:pb-32">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">City Overview</h2>
          <div className="prose prose-xl max-w-none text-green-50 space-y-6">
            <p className="text-lg md:text-xl leading-relaxed">San Pedro, officially the City of San Pedro (Tagalog: Lungsod ng San Pedro), is a 3rd class component city in the province of Laguna, Philippines. According to the 2020 census, it has a population of 326,001 people. It is named after its patron saint, Peter the Apostle.</p>
            <p className="text-lg md:text-xl leading-relaxed">San Pedro has been dubbed as &quot;dormitory town&quot; of Metro Manila and migrants from other provinces commuting everyday through its highly efficient road and transport system. Despite being one of the smallest political units in the entire province, with a total land area of only 24.05 km², San Pedro is the 5th most populous city (out of 6) after the cities of Calamba, Santa Rosa, Biñan and Cabuyao. The city also has the highest population density in the province of Laguna and in the whole Calabarzon region, having 14,000 people/km². As a first class municipality, it became a component city of Laguna by virtue of RA 10420 dated March 27, 2013.</p>
            <p className="text-lg md:text-xl leading-relaxed">San Pedro is located in Region IV-A or Calabarzon. San Pedro is the boundary between Laguna and Metro Manila, so San Pedro is known as &quot;Laguna&apos;s Gateway to Metro Manila&quot;. San Pedro shares boundaries with Metro Manila&apos;s southernmost city, Muntinlupa (North) bounded with Tunasan River, Biñan (South), Dasmariñas (West), Carmona and Gen. Mariano Alvarez (Southwest) bound with San Isidro River. Its position makes San Pedro a popular suburban residential community, where many residents commute daily to Metro Manila for work.</p>
          </div>
        </div>
                {/* Bottom Wave */}
        <div className="absolute -bottom-1 left-0 right-0 z-20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#f0fdf4"
              fillOpacity="1"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="relative py-16 md:py-24 bg-green-50 text-green-900 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
              <div className="group rounded-3xl p-8 md:p-12 border border-green-100 shadow-xl transition-all duration-300 cursor-pointer min-h-[280px] flex flex-col justify-center items-stretch relative overflow-hidden bg-white hover:bg-green-50">
                <div className="absolute inset-0 flex flex-col items-center justify-center group-hover:items-start group-hover:justify-start group-hover:p-6 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-green-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold mb-4 transition-all duration-300 text-center group-hover:text-left w-full">Mission</h2>
                  <p className="text-green-900 text-lg md:text-xl leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-56 overflow-hidden flex items-center text-left w-full group-hover:static group-hover:relative">Deliver the highest quality of basic services to our constituents while optimizing our resources in accordance with the statutory requirements and our core values.</p>
                </div>
              </div>
            <div className="group rounded-3xl p-8 md:p-12 border border-green-100 shadow-xl transition-all duration-300 cursor-pointer min-h-[280px] flex flex-col justify-center items-stretch relative overflow-hidden bg-white hover:bg-green-50">
              <div className="absolute inset-0 flex flex-col items-center justify-center group-hover:items-start group-hover:justify-start group-hover:p-6 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-green-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold mb-4 transition-all duration-300 text-center group-hover:text-left w-full">Vision</h2>
                <p className="text-green-900 text-lg md:text-xl leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-40 overflow-hidden flex items-center text-left w-full group-hover:static group-hover:relative">San Pedro City: A leading recognized smART City in CALABARZON by 2032.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-12 md:py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2">Core Values</h2>
          <p className="text-lg text-center text-gray-600 mb-8">The guiding principles that shape our city&apos;s culture, service, and leadership.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* SAN */}
            <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100 bg-white shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-3xl font-bold text-green-700 mb-6 text-center">SAN</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">S</span>
                    <span className="text-lg text-gray-700">Selflessness</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">A</span>
                    <span className="text-lg text-gray-700">Adaptability</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">N</span>
                    <span className="text-lg text-gray-700">Nobility</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* PEDRO */}
            <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100 bg-white shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-3xl font-bold text-green-700 mb-6 text-center">PEDRO</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">P</span>
                    <span className="text-lg text-gray-700">Professionalism</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">E</span>
                    <span className="text-lg text-gray-700">Excellence</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">D</span>
                    <span className="text-lg text-gray-700">Dedication</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">R</span>
                    <span className="text-lg text-gray-700">Respect</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">O</span>
                    <span className="text-lg text-gray-700">Obedience</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CITY */}
            <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100 bg-white shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-3xl font-bold text-green-700 mb-6 text-center">CITY</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">C</span>
                    <span className="text-lg text-gray-700">Courage</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">I</span>
                    <span className="text-lg text-gray-700">Innovation</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">T</span>
                    <span className="text-lg text-gray-700">Teamwork</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-green-600 flex-shrink-0">Y</span>
                    <span className="text-lg text-gray-700">Yes to Life</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tagline Section */}
          <div className="mt-24">
            <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2">Tagline</h3>
            <p className="text-lg text-center text-gray-600 mb-8">A vision statement that reflects our commitment to progress, unity, and excellence in San Pedro City.</p>
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-3xl p-8 text-white shadow-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="grid md:grid-cols-3 gap-6">
                {/* UNA */}
                <div className="space-y-3">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">U</span>
                    <span className="text-lg">Unveiling</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">N</span>
                    <span className="text-lg">New</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">A</span>
                    <span className="text-lg">Age of</span>
                  </div>
                </div>
                {/* SA */}
                <div className="space-y-3">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">S</span>
                    <span className="text-lg">Strategic</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">A</span>
                    <span className="text-lg">Advancement</span>
                  </div>
                </div>
                {/* LAGUNA */}
                <div className="space-y-3">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">L</span>
                    <span className="text-lg">Leadership</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">A</span>
                    <span className="text-lg">Accountability</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">G</span>
                    <span className="text-lg">Good Governance</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">U</span>
                    <span className="text-lg">Unparalleled Service</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">N</span>
                    <span className="text-lg">Neutrality</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-bold text-green-200 flex-shrink-0">A</span>
                    <span className="text-lg">Acknowledgement</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-green-50 to-white rounded-3xl shadow-xl p-8 md:p-12 border border-green-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="flex flex-col items-start mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-xl flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-green-50" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">History</h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p>The area where the modern city of San Pedro is found served as the native settlement of the Tagalogs centuries before Spanish contact. The Laguna de Bay and the San Isidro River gave livelihood and food to the early settlers. The Laguna Copperplate Inscription dated back to 900 AD mentioning the ancient polity of Tondo was found on Lumban, Laguna giving the idea that the area of San Pedro which some independent Ancient Barangays headed by their own Datus are settled was under the influence if not directly under the alliance network of the Lakan of Tondo.</p>
              <p>On January 16, 1571, it was announced by Miguel López de Legazpi that a settlement called &quot;Tabuko&quot; which is an old Tagalog term that means &quot;the end part of the river&quot; be converted to an encomienda or a town under the helm of Gaspar Ramirez. A month after Miguel López de Legazpi established Manila as the capital of Spanish East Indies, Legazpi&apos;s grandson and conquistador Juan de Salcedo, while exploring the region of Laguna de Bay, founded a settlement in Biñan which was annexed as a barrio to Tabuko, a large town which also then comprised what are now the cities of San Pedro, Santa Rosa, and Cabuyao.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Policy Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="flex flex-col items-start mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Quality Policy</h2>
              <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                <p>The City Government of San Pedro is committed to excellent delivery of basic services, functions and facilities to its constituents through the efficient use of its resources guided by its core values.</p>
                <p>In pursuit of this commitment, we stretch our collective efforts to render the same in accordance with the standards set by ISO 9001:2015, and applicable legal statutory and regulatory requirements, consistent with our passion for continual improvement to sustain the satisfaction of our internal and external clients.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
