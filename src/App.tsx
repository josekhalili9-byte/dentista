/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  Stethoscope, 
  ShieldCheck, 
  Award, 
  ChevronRight, 
  Menu, 
  X,
  Lock,
  Trash2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Reservation {
  id: number;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  service: string;
  created_at: string;
}

// --- Components ---

const Navbar = ({ onAdminClick }: { onAdminClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-blue-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-blue-900 tracking-tight">Dental<span className="text-blue-600">Sonrisa</span></span>
            </div>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <a href="#inicio" className="text-blue-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Inicio</a>
              <a href="#servicios" className="text-blue-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Servicios</a>
              <a href="#reservar" className="text-blue-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Reservar</a>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={onAdminClick}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm px-4 py-2 rounded-full border border-blue-200 hover:border-blue-400 transition-all"
            >
              <Lock className="w-4 h-4" />
              Admin
            </button>
            <a 
              href="#reservar"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Cita
            </a>
          </div>
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-blue-900 p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-blue-50 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#inicio" className="block px-3 py-2 text-blue-900 font-medium" onClick={() => setIsOpen(false)}>Inicio</a>
              <a href="#servicios" className="block px-3 py-2 text-blue-900 font-medium" onClick={() => setIsOpen(false)}>Servicios</a>
              <a href="#reservar" className="block px-3 py-2 text-blue-900 font-medium" onClick={() => setIsOpen(false)}>Reservar</a>
              <button 
                onClick={() => { onAdminClick(); setIsOpen(false); }}
                className="w-full text-left px-3 py-2 text-blue-600 font-medium flex items-center gap-2"
              >
                <Lock className="w-4 h-4" /> Admin
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="inicio" className="relative bg-blue-50 py-20 lg:py-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl lg:text-7xl font-extrabold text-blue-900 leading-tight">
            Tu sonrisa es <br />
            <span className="text-blue-600 italic">nuestra prioridad</span>
          </h1>
          <p className="mt-6 text-xl text-blue-700 max-w-lg">
            Cuidado dental avanzado con tecnología de punta y un equipo humano comprometido con tu bienestar.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a 
              href="#reservar"
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2"
            >
              Reservar mi Cita <ChevronRight className="w-5 h-5" />
            </a>
            <a 
              href="#servicios"
              className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all border border-blue-100 flex items-center justify-center"
            >
              Ver Servicios
            </a>
          </div>
          <div className="mt-12 flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-blue-900">15+</span>
              <span className="text-sm text-blue-600 font-medium">Años de Experiencia</span>
            </div>
            <div className="w-px h-10 bg-blue-200"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-blue-900">10k+</span>
              <span className="text-sm text-blue-600 font-medium">Pacientes Felices</span>
            </div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 lg:mt-0 relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070" 
              alt="Dentista trabajando" 
              className="w-full h-[500px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-blue-50 flex items-center gap-4">
            <div className="bg-emerald-100 p-3 rounded-full">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-blue-900">Seguro Dental</p>
              <p className="text-xs text-blue-500">Cobertura completa</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
    {/* Background Pattern */}
    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
  </section>
);

const Services = () => {
  const services = [
    { title: "Ortodoncia", desc: "Alineamos tu sonrisa con las técnicas más modernas.", icon: <Award className="w-8 h-8" /> },
    { title: "Implantes", desc: "Recupera la funcionalidad y estética de tu boca.", icon: <ShieldCheck className="w-8 h-8" /> },
    { title: "Limpieza", desc: "Mantenimiento preventivo para una salud óptima.", icon: <Stethoscope className="w-8 h-8" /> },
    { title: "Blanqueamiento", desc: "Dientes más blancos en una sola sesión.", icon: <CheckCircle2 className="w-8 h-8" /> },
  ];

  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Nuestros Servicios</h2>
          <p className="text-4xl font-bold text-blue-900 mb-6">Ofrecemos soluciones integrales para tu salud bucal</p>
          <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-blue-50 border border-blue-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all group"
            >
              <div className="bg-white p-4 rounded-2xl shadow-sm mb-6 inline-block text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">{s.title}</h3>
              <p className="text-blue-700 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: 'Limpieza'
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', date: '', time: '', service: 'Limpieza' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="reservar" className="py-24 bg-blue-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Reserva tu cita hoy mismo</h2>
            <p className="text-blue-200 text-lg mb-10">
              Completa el formulario y nuestro equipo te contactará para confirmar tu horario. 
              Estamos listos para brindarte la mejor atención.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-white">
                <div className="bg-blue-800 p-3 rounded-xl">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-blue-300">Llámanos</p>
                  <p className="font-bold">+34 900 123 456</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white">
                <div className="bg-blue-800 p-3 rounded-xl">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-blue-300">Horario</p>
                  <p className="font-bold">Lun - Vie: 9:00 - 20:00</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 lg:mt-0">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-3xl shadow-2xl"
            >
              {status === 'success' ? (
                <div className="text-center py-12">
                  <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-2">¡Reserva Recibida!</h3>
                  <p className="text-blue-600">Nos pondremos en contacto contigo pronto.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-blue-600 font-bold hover:underline"
                  >
                    Hacer otra reserva
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-blue-900 mb-2">Nombre Completo</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-5 h-5 text-blue-400" />
                        <input 
                          required
                          type="text" 
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-blue-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                          placeholder="Juan Pérez"
                          value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-blue-900 mb-2">Teléfono</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 w-5 h-5 text-blue-400" />
                        <input 
                          required
                          type="tel" 
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-blue-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                          placeholder="600 000 000"
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-blue-900 mb-2">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-5 h-5 text-blue-400" />
                      <input 
                        required
                        type="email" 
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-blue-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                        placeholder="juan@ejemplo.com"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-blue-900 mb-2">Fecha</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 w-5 h-5 text-blue-400" />
                        <input 
                          required
                          type="date" 
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-blue-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                          value={formData.date}
                          onChange={e => setFormData({...formData, date: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-blue-900 mb-2">Hora</label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-3 w-5 h-5 text-blue-400" />
                        <input 
                          required
                          type="time" 
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-blue-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                          value={formData.time}
                          onChange={e => setFormData({...formData, time: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-blue-900 mb-2">Servicio</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all appearance-none bg-white"
                      value={formData.service}
                      onChange={e => setFormData({...formData, service: e.target.value})}
                    >
                      <option>Limpieza</option>
                      <option>Ortodoncia</option>
                      <option>Implantes</option>
                      <option>Blanqueamiento</option>
                      <option>Revisión General</option>
                    </select>
                  </div>
                  <button 
                    disabled={status === 'loading'}
                    type="submit"
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 disabled:opacity-50"
                  >
                    {status === 'loading' ? 'Procesando...' : 'Confirmar Reserva'}
                  </button>
                  {status === 'error' && (
                    <p className="text-red-500 text-sm text-center mt-2 flex items-center justify-center gap-1">
                      <AlertCircle className="w-4 h-4" /> Error al procesar. Inténtalo de nuevo.
                    </p>
                  )}
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
      {/* Background circles */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-800 rounded-full -translate-x-1/2 translate-y-1/2 opacity-50"></div>
    </section>
  );
};

const AdminModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [password, setPassword] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '8718') {
      setIsAuth(true);
      fetchReservations();
    } else {
      setError('Clave incorrecta');
      setTimeout(() => setError(''), 3000);
    }
  };

  const fetchReservations = async () => {
    try {
      const res = await fetch('/api/reservations', {
        headers: { 'x-admin-password': '8718' }
      });
      if (res.ok) {
        const data = await res.json();
        setReservations(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-blue-900/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl relative z-10 overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="p-6 border-b border-blue-50 flex justify-between items-center bg-blue-50">
          <h2 className="text-xl font-bold text-blue-900 flex items-center gap-2">
            <Lock className="w-5 h-5 text-blue-600" />
            Panel de Administración
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-blue-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-blue-900" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {!isAuth ? (
            <div className="max-w-sm mx-auto py-12 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Acceso Restringido</h3>
              <form onSubmit={handleLogin} className="space-y-4">
                <input 
                  type="password" 
                  placeholder="Introduce la clave"
                  className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoFocus
                />
                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
                  Entrar
                </button>
                {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-blue-900">Listado de Reservas ({reservations.length})</h3>
                <button 
                  onClick={fetchReservations}
                  className="text-blue-600 text-sm font-bold hover:underline"
                >
                  Actualizar
                </button>
              </div>
              
              {reservations.length === 0 ? (
                <div className="text-center py-20 bg-blue-50 rounded-2xl border border-dashed border-blue-200">
                  <Calendar className="w-12 h-12 text-blue-300 mx-auto mb-4" />
                  <p className="text-blue-600 font-medium">No hay reservas registradas aún.</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {reservations.map((r) => (
                    <div key={r.id} className="bg-white border border-blue-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                          <User className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-blue-900">{r.name}</p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                            <span className="text-sm text-blue-600 flex items-center gap-1"><Mail className="w-3 h-3" /> {r.email}</span>
                            <span className="text-sm text-blue-600 flex items-center gap-1"><Phone className="w-3 h-3" /> {r.phone}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
                          <p className="text-xs text-blue-500 uppercase font-bold">Fecha y Hora</p>
                          <p className="text-sm font-bold text-blue-900">{r.date} - {r.time}</p>
                        </div>
                        <div className="bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                          <p className="text-xs text-emerald-500 uppercase font-bold">Servicio</p>
                          <p className="text-sm font-bold text-emerald-900">{r.service}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-white border-t border-blue-50 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Stethoscope className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-blue-900 tracking-tight">Dental<span className="text-blue-600">Sonrisa</span></span>
        </div>
        <div className="flex gap-8 text-blue-600 font-medium text-sm">
          <a href="#" className="hover:text-blue-900">Privacidad</a>
          <a href="#" className="hover:text-blue-900">Términos</a>
          <a href="#" className="hover:text-blue-900">Contacto</a>
        </div>
        <p className="text-blue-400 text-sm">
          © {new Date().getFullYear()} Clínica Dental Sonrisa. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar onAdminClick={() => setIsAdminOpen(true)} />
      
      <main>
        <Hero />
        <Services />
        <BookingForm />
      </main>

      <Footer />

      <AnimatePresence>
        {isAdminOpen && (
          <AdminModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
