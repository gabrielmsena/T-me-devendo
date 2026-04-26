/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { ChevronLeft, Calendar as CalendarIcon, Video, Building2, MessageSquare, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function App() {
  const [screen, setScreen] = useState<'home' | 'data' | 'type' | 'dateTime' | 'dashboard'>('home');

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return (
          <div className="relative min-h-screen flex items-end justify-center pb-12 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop')" }}>
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
            <Card className="w-[90%] max-w-sm bg-white/80 backdrop-blur-md rounded-3xl border-none shadow-xl">
              <CardContent className="p-8 flex flex-col items-center text-center">
                <h1 className="text-4xl font-serif text-slate-800 mb-2">Núcleo Slim</h1>
                <p className="text-slate-600 mb-8 font-light tracking-wide">Estética & Emagrecimento</p>
                <Button className="w-full bg-[#c5a67e] hover:bg-[#b0936b] text-white rounded-full py-6 font-medium shadow-lg" onClick={() => setScreen('type')}>
                  Agende sua Consulta
                </Button>
              </CardContent>
            </Card>
          </div>
        );
      case 'type':
        return (
          <div className="min-h-screen bg-[#f5f2ed] p-6">
            <Button variant="ghost" className="mb-6 px-0 hover:bg-transparent" onClick={() => setScreen('home')}>
                <ChevronLeft />
            </Button>
            <h2 className="text-3xl font-serif text-slate-800 mb-8">Select Consultation Type</h2>
            <div className="space-y-4">
              <Card className="bg-white/50 border-slate-200 cursor-pointer hover:border-[#c5a67e]" onClick={() => setScreen('dateTime')}>
                <CardContent className="p-6 flex items-start gap-4">
                    <Video className="w-10 h-10 text-[#c5a67e]" />
                    <div>
                        <h3 className="font-medium text-lg">Consulta Online</h3>
                        <p className="text-sm text-slate-600">Video consultation via Microsoft Teams. Secure and convenient.</p>
                    </div>
                </CardContent>
              </Card>
              <Card className="bg-white/50 border-slate-200 cursor-pointer hover:border-[#c5a67e]" onClick={() => setScreen('dateTime')}>
                <CardContent className="p-6 flex items-start gap-4">
                    <Building2 className="w-10 h-10 text-[#c5a67e]" />
                    <div>
                        <h3 className="font-medium text-lg">Consulta Presencial</h3>
                        <p className="text-sm text-slate-600">In-person appointment at our clinic. Choose the best time.</p>
                    </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      case 'dateTime':
        return (
          <div className="min-h-screen bg-[#f5f2ed] p-6">
            <div className='flex justify-between items-center mb-6'>
                <Button variant="ghost" className="px-0 hover:bg-transparent" onClick={() => setScreen('type')}>
                    <ChevronLeft />
                </Button>
                <span className='text-sm text-slate-600'>Núcleo Slim</span>
            </div>
            <h2 className="text-3xl font-serif text-slate-800 mb-6 text-center">Select Date and Time</h2>
            <Card className="bg-white/50 border-slate-200 mb-6">
                <CardContent className='flex justify-center p-4'>
                    <Calendar mode="single" className="rounded-md" />
                </CardContent>
            </Card>
            <h3 className='font-medium mb-4'>Available Times</h3>
            <div className='grid grid-cols-3 gap-3 mb-8'>
                {['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'].map(time => (
                    <Button key={time} variant={time === '02:00 PM' ? 'default' : 'outline'} className={cn('rounded-full', time === '02:00 PM' ? 'bg-[#c5a67e]' : 'bg-transparent border-slate-300')}>
                        {time}
                    </Button>
                ))}
            </div>
            <Button className="w-full bg-slate-900 text-white rounded-full py-6" onClick={() => setScreen('data')}>Continue</Button>
          </div>
        );
      case 'data':
        return (
            <div className="min-h-screen bg-[#f5f2ed] p-6">
              <div className='text-right text-sm text-slate-500 mb-4'>3 de 4</div>
              <h2 className="text-3xl font-serif text-slate-800 mb-8">Dados do paciente</h2>
              <div className="space-y-6">
                <div className='space-y-1'>
                    <Label className='text-xs text-slate-500'>NOME COMPLETO</Label>
                    <Input placeholder="Digite seu nome" className='border-slate-300' />
                </div>
                <div className='space-y-1'>
                    <Label className='text-xs text-slate-500'>DATA DE NASCIMENTO</Label>
                    <Input placeholder="dd/mm/aaaa" className='border-slate-300' />
                </div>
                <div className='space-y-1'>
                    <Label className='text-xs text-slate-500'>CELULAR (WHATSAPP)</Label>
                    <Input placeholder="(11) 90000-0000" className='border-slate-300' />
                </div>
                <div className='space-y-1'>
                    <Label className='text-xs text-slate-500'>E-MAIL</Label>
                    <Input placeholder="seuemail@exemplo.com" className='border-slate-300' />
                </div>
                <div className='space-y-1'>
                    <Label className='text-xs text-slate-500'>CPF</Label>
                    <Input placeholder="000.000.000-00" className='border-slate-300' />
                </div>
                <Button className="w-full bg-slate-900 text-white rounded-full py-6" onClick={() => setScreen('dashboard')}>CONTINUAR</Button>
              </div>
            </div>
        );
      case 'dashboard':
        return (
          <div className="min-h-screen bg-[#f5f2ed] p-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-serif text-slate-800">Bem-vindo(a), [Nome]</h2>
              <Bell className="w-6 h-6 text-slate-600" />
            </div>
            <div className='space-y-6'>
                <Card className="bg-white/80 border-slate-200">
                <CardContent className="p-6">
                    <h3 className="font-medium text-lg mb-4">Suas Consultas</h3>
                    <p className="text-slate-600 text-sm">Nenhuma consulta agendada no momento.</p>
                </CardContent>
                </Card>
                
                <Card className="bg-white/80 border-slate-200">
                <CardContent className="p-6">
                    <h3 className="font-medium text-lg mb-4">Calendário de Aplicações</h3>
                    <p className="text-slate-600 text-sm">Nenhuma aplicação agendada.</p>
                </CardContent>
                </Card>

                <Card className="bg-white/80 border-slate-200">
                <CardContent className="p-6 flex items-start gap-4">
                    <MessageSquare className="w-10 h-10 text-[#c5a67e]" />
                    <div>
                        <h3 className="font-medium text-lg">Fale com nosso time</h3>
                        <p className="text-sm text-slate-600">Tire suas dúvidas diretamente com nossa equipe.</p>
                    </div>
                </CardContent>
                </Card>
            </div>
          </div>
        );
    }
  };

  return <main>{renderScreen()}</main>;
}

