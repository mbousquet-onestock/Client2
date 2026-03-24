/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronRight, UserPlus, ArrowLeft, Edit2, ShoppingBag, Users, Clock, Calendar, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLIENTS } from './data';
import { Client } from './types';

type Tab = 'Détails' | 'Historique d\'achat' | 'Enfants' | 'Rendez-vous';

export default function App() {
  const [clients, setClients] = useState<Client[]>(CLIENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdvancedSearch, setIsAdvancedSearch] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('Détails');
  const [advancedFields, setAdvancedFields] = useState({
    firstName: '',
    email: '',
    phone: '',
    zipCode: ''
  });

  const [newClient, setNewClient] = useState({
    gender: 'Madame',
    firstName: '',
    lastName: '',
    birthDate: '',
    email: '',
    phone: '',
    phonePrefix: '+33',
    address1: '',
    address2: '',
    city: '',
    zipCode: '',
    country: 'FR',
    newsletterEmail: true,
    newsletterSms: true
  });

  const filteredClients = useMemo(() => {
    if (!searchTerm && !advancedFields.firstName && !advancedFields.email && !advancedFields.phone && !advancedFields.zipCode) {
      return [];
    }
    return clients.filter(client => {
      const matchName = client.lastName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        client.firstName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchFirstName = client.firstName.toLowerCase().includes(advancedFields.firstName.toLowerCase());
      const matchEmail = client.email.toLowerCase().includes(advancedFields.email.toLowerCase());
      const matchPhone = client.phone.includes(advancedFields.phone);
      const matchZip = client.zipCode.includes(advancedFields.zipCode);

      return matchName && matchFirstName && matchEmail && matchPhone && matchZip;
    });
  }, [searchTerm, advancedFields, clients]);

  const handleBack = () => {
    setSelectedClient(null);
    setActiveTab('Détails');
  };

  const handleEditClient = () => {
    if (!selectedClient) return;
    setNewClient({
      gender: 'Madame', // Default or extract if stored
      firstName: selectedClient.firstName,
      lastName: selectedClient.lastName,
      birthDate: '', // Not in Client type yet, using empty
      email: selectedClient.email,
      phone: selectedClient.phone,
      phonePrefix: selectedClient.phonePrefix,
      address1: selectedClient.address,
      address2: '',
      city: selectedClient.city,
      zipCode: selectedClient.zipCode,
      country: selectedClient.country,
      newsletterEmail: selectedClient.newsletterEmail,
      newsletterSms: selectedClient.newsletterSms
    });
    setIsEditing(true);
    setIsAddModalOpen(true);
  };

  const handleSaveClient = () => {
    if (isEditing && selectedClient) {
      const updatedClients = clients.map(c => 
        c.id === selectedClient.id 
          ? { 
              ...c, 
              firstName: newClient.firstName,
              lastName: newClient.lastName,
              email: newClient.email,
              phone: newClient.phone,
              address: newClient.address1,
              city: newClient.city,
              zipCode: newClient.zipCode,
              newsletterEmail: newClient.newsletterEmail,
              newsletterSms: newClient.newsletterSms
            } 
          : c
      );
      setClients(updatedClients);
      // Update selected client view
      const updated = updatedClients.find(c => c.id === selectedClient.id);
      if (updated) setSelectedClient(updated);
    } else {
      // Add logic (mock)
      const newC: Client = {
        id: Math.random().toString(36).substr(2, 9),
        firstName: newClient.firstName,
        lastName: newClient.lastName,
        email: newClient.email,
        phone: newClient.phone,
        phonePrefix: newClient.phonePrefix,
        address: newClient.address1,
        zipCode: newClient.zipCode,
        city: newClient.city,
        region: '',
        country: newClient.country,
        fidelityId: 'Fid-NEW-' + Math.floor(Math.random() * 1000000),
        points: 0,
        pointsExpDate: '2027-01-01',
        fidelityCheques: 0,
        fidelityChequesValue: 0,
        newsletterEmail: newClient.newsletterEmail,
        newsletterSms: newClient.newsletterSms,
        deliveryAddress: newClient.address1 + ', ' + newClient.zipCode + ' ' + newClient.city,
        orders: [],
        children: [],
        appointments: []
      };
      setClients([...clients, newC]);
    }
    setIsAddModalOpen(false);
    setIsEditing(false);
  };

  const handleOpenAddModal = () => {
    setNewClient({
      gender: 'Madame',
      firstName: '',
      lastName: '',
      birthDate: '',
      email: '',
      phone: '',
      phonePrefix: '+33',
      address1: '',
      address2: '',
      city: '',
      zipCode: '',
      country: 'FR',
      newsletterEmail: true,
      newsletterSms: true
    });
    setIsEditing(false);
    setIsAddModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#E5E7EB] font-sans text-gray-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {!selectedClient ? (
          <div className="space-y-6">
            {/* Search Header */}
            <div className="bg-white p-4 shadow-sm rounded-sm flex flex-col md:flex-row items-stretch md:items-center gap-4">
              <div className="flex-1 flex items-center border border-gray-200 rounded-sm overflow-hidden">
                <div className="pl-3 text-gray-400">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Nom"
                  className="w-full p-2.5 outline-none text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button 
                  onClick={() => setIsAdvancedSearch(!isAdvancedSearch)}
                  className="px-3 py-2 text-xs text-gray-500 hover:bg-gray-50 flex items-center gap-1 border-l border-gray-200"
                >
                  Recherche avancée
                  <ChevronDown size={14} className={`transition-transform ${isAdvancedSearch ? 'rotate-180' : ''}`} />
                </button>
              </div>
              <div className="flex gap-2">
                <button className="bg-[#26B9B1] text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-[#1f9b94] transition-colors">
                  Rechercher
                </button>
                <button 
                  onClick={handleOpenAddModal}
                  className="bg-[#26B9B1] text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-[#1f9b94] transition-colors flex items-center gap-2"
                >
                  <UserPlus size={18} />
                  Ajouter client
                </button>
              </div>
            </div>

            {/* Advanced Search Fields */}
            <AnimatePresence>
              {isAdvancedSearch && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-white p-6 shadow-sm rounded-sm border-t border-gray-100 overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500 font-medium">Prénom</label>
                      <input
                        type="text"
                        placeholder="Rechercher"
                        className="w-full p-2 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                        value={advancedFields.firstName}
                        onChange={(e) => setAdvancedFields({...advancedFields, firstName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500 font-medium">Email</label>
                      <input
                        type="text"
                        placeholder="Rechercher"
                        className="w-full p-2 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                        value={advancedFields.email}
                        onChange={(e) => setAdvancedFields({...advancedFields, email: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500 font-medium">Téléphone</label>
                      <input
                        type="text"
                        placeholder="Rechercher"
                        className="w-full p-2 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                        value={advancedFields.phone}
                        onChange={(e) => setAdvancedFields({...advancedFields, phone: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500 font-medium">Code postal</label>
                      <input
                        type="text"
                        placeholder="Rechercher"
                        className="w-full p-2 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                        value={advancedFields.zipCode}
                        onChange={(e) => setAdvancedFields({...advancedFields, zipCode: e.target.value})}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Search Results */}
            {filteredClients.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-gray-600">Rechercher client</h2>
                <div className="space-y-3">
                  {filteredClients.map(client => (
                    <div 
                      key={client.id}
                      onClick={() => setSelectedClient(client)}
                      className="bg-white p-6 shadow-sm rounded-sm cursor-pointer hover:shadow-md transition-shadow border-l-4 border-transparent hover:border-[#26B9B1]"
                    >
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <h3 className="font-bold text-lg uppercase">{client.lastName} {client.firstName}</h3>
                          <p className="text-sm text-gray-600">{client.email} | {client.phone}</p>
                          <p className="text-sm text-gray-500 uppercase">{client.address}</p>
                          <p className="text-sm text-gray-500">{client.fidelityId}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-sm font-medium text-gray-700">{client.points.toFixed(1)} pts • Exp {client.pointsExpDate}</span>
                            <span className="text-sm font-medium text-gray-700">{client.fidelityCheques} chèques fidélité • {client.fidelityChequesValue}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-6">
            {/* Sidebar */}
            <div className="w-full md:w-64 flex-shrink-0">
              <div className="bg-white shadow-sm rounded-sm overflow-hidden">
                <button 
                  onClick={handleBack}
                  className="w-full p-4 flex items-center gap-3 text-sm font-bold uppercase border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <ArrowLeft size={16} />
                  {selectedClient.firstName} {selectedClient.lastName}
                </button>
                <nav className="flex flex-col">
                  {(['Détails', 'Historique d\'achat', 'Enfants', 'Rendez-vous'] as Tab[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`p-4 text-left text-sm font-medium flex justify-between items-center transition-all border-l-4 ${
                        activeTab === tab 
                          ? 'bg-gray-50 border-[#26B9B1] text-gray-900' 
                          : 'border-transparent text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {tab}
                      <ChevronRight size={14} className={activeTab === tab ? 'text-[#26B9B1]' : 'text-gray-300'} />
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 space-y-6">
              {/* Client Header Card */}
              <div className="bg-white p-6 shadow-sm rounded-sm flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#E0F2F1] rounded-full flex items-center justify-center text-[#26B9B1]">
                    <Users size={32} />
                  </div>
                  <div>
                    <h2 className="font-bold text-lg uppercase">{selectedClient.firstName} {selectedClient.lastName}</h2>
                    <p className="text-sm text-gray-600">{selectedClient.email} | {selectedClient.phone}</p>
                    <p className="text-sm text-gray-500 uppercase">{selectedClient.address}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs font-medium text-gray-700">{selectedClient.points.toFixed(1)} pts • Exp {selectedClient.pointsExpDate}</span>
                      <span className="text-xs font-medium text-gray-700">{selectedClient.fidelityCheques} chèques fidélité • {selectedClient.fidelityChequesValue}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={handleEditClient}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <Edit2 size={18} />
                </button>
              </div>

              {/* Tab Content */}
              <div className="space-y-6">
                {activeTab === 'Détails' && (
                  <div className="space-y-6">
                    <section className="bg-white shadow-sm rounded-sm overflow-hidden">
                      <div className="p-4 border-b border-gray-100 bg-gray-50">
                        <h3 className="text-sm font-bold uppercase">Abonnements</h3>
                      </div>
                      <div className="p-6 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Abonnement newsletter email</span>
                          <div 
                            className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${selectedClient.newsletterEmail ? 'bg-[#26B9B1]' : 'bg-gray-300'}`}
                            onClick={() => {}}
                          >
                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${selectedClient.newsletterEmail ? 'translate-x-6' : 'translate-x-0'}`} />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Abonnement newsletter sms</span>
                          <div 
                            className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${selectedClient.newsletterSms ? 'bg-[#26B9B1]' : 'bg-gray-300'}`}
                            onClick={() => {}}
                          >
                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${selectedClient.newsletterSms ? 'translate-x-6' : 'translate-x-0'}`} />
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="bg-white shadow-sm rounded-sm overflow-hidden">
                      <div className="p-4 border-b border-gray-100 bg-gray-50">
                        <h3 className="text-sm font-bold uppercase">Adresse de livraison</h3>
                      </div>
                      <div className="p-6">
                        <p className="font-bold text-sm uppercase">{selectedClient.firstName} {selectedClient.lastName}</p>
                        <p className="text-sm text-gray-600 mt-1">{selectedClient.deliveryAddress}</p>
                      </div>
                    </section>
                  </div>
                )}

                {activeTab === 'Historique d\'achat' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 shadow-sm rounded-sm flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#E0F2F1] rounded-full flex items-center justify-center text-[#26B9B1]">
                        <ShoppingBag size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-sm">{selectedClient.orders.length} commandes | Total : {selectedClient.orders.reduce((acc, o) => acc + o.total, 0).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</p>
                        <p className="text-xs text-gray-500">Panier moyen : {(selectedClient.orders.reduce((acc, o) => acc + o.total, 0) / (selectedClient.orders.length || 1)).toFixed(2)} € | Nombre moyen d'articles : 2,65</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-600">Mes achats</h3>
                      {selectedClient.orders.map(order => (
                        <div key={order.id} className="bg-white shadow-sm rounded-sm overflow-hidden">
                          <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center gap-3 text-xs font-bold uppercase text-gray-700">
                            <ShoppingBag size={14} />
                            <span>{order.id} | {order.date} | Total : {order.total.toFixed(2)} € | {order.store}</span>
                          </div>
                          <div className="p-6 flex flex-wrap gap-8">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="w-32 space-y-2 text-center">
                                <img 
                                  src={item.imageUrl} 
                                  alt={item.name} 
                                  className="w-full aspect-[3/4] object-cover rounded-sm"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="space-y-0.5">
                                  <p className="text-[10px] text-gray-500 uppercase leading-tight">{item.name}</p>
                                  <p className="text-[10px] text-gray-500 uppercase">{item.color}</p>
                                  <p className="text-[10px] text-gray-500 uppercase">{item.size}</p>
                                  <p className="text-[10px] text-gray-500 uppercase">x{item.quantity}</p>
                                  <p className="text-xs font-bold">{item.price.toFixed(2)} €</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'Enfants' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 shadow-sm rounded-sm flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#E0F2F1] rounded-full flex items-center justify-center text-[#26B9B1]">
                        <Users size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm uppercase">Enfants</h3>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {selectedClient.children.map(child => (
                        <div key={child.id} className="bg-white p-4 shadow-sm rounded-sm flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-[#E0F2F1] rounded-full flex items-center justify-center text-[#26B9B1]">
                              <Users size={20} />
                            </div>
                            <div>
                              <h4 className="font-bold text-sm uppercase">{child.name}</h4>
                              <p className="text-xs text-gray-500">{child.gender} | {child.relation}</p>
                              <p className="text-xs text-gray-500">Date de naissance {child.birthDate}</p>
                            </div>
                          </div>
                          <button className="p-2 text-gray-400 hover:text-gray-600">
                            <Edit2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-sm text-xs font-bold uppercase hover:bg-gray-50 transition-colors">
                      Ajouter un enfant
                    </button>
                  </div>
                )}

                {activeTab === 'Rendez-vous' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 shadow-sm rounded-sm flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#E0F2F1] rounded-full flex items-center justify-center text-[#26B9B1]">
                        <Clock size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-sm">{selectedClient.appointments.length} rendez-vous</p>
                      </div>
                    </div>

                    {selectedClient.appointments.length === 0 ? (
                      <div className="bg-white p-12 text-center space-y-4 shadow-sm rounded-sm">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mx-auto">
                          <Calendar size={32} />
                        </div>
                        <p className="text-sm text-gray-500">Aucun rendez-vous prévu pour le moment.</p>
                        <button className="bg-[#26B9B1] text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-[#1f9b94] transition-colors">
                          Prendre rendez-vous
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {selectedClient.appointments.map(apt => (
                          <div key={apt.id} className="bg-white p-4 shadow-sm rounded-sm border-b border-gray-100 last:border-0">
                            <div className="flex justify-between items-center">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                  {apt.staffName && (
                                    <h4 className="font-bold text-sm uppercase text-gray-800">{apt.staffName}</h4>
                                  )}
                                  {apt.badge && (
                                    <span className="bg-gray-400 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">
                                      {apt.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600">
                                  {apt.date} • {apt.time}
                                </p>
                                {apt.status && (
                                  <span className="inline-block bg-[#26B9B1] text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                                    {apt.status}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-6">
                                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                                  <X size={18} />
                                </button>
                                <div className="w-8 h-8 bg-[#26B9B1] rounded-full flex items-center justify-center text-white shadow-sm">
                                  <Check size={18} />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Client Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-xl rounded-sm shadow-xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                <h2 className="font-bold text-gray-800">{isEditing ? 'Modifier un client' : 'Ajouter un client'}</h2>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-6">
                {/* Gender Selection */}
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="radio" 
                        name="gender" 
                        className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-[#26B9B1] transition-all"
                        checked={newClient.gender === 'Monsieur'}
                        onChange={() => setNewClient({...newClient, gender: 'Monsieur'})}
                      />
                      <div className="absolute w-2.5 h-2.5 bg-[#26B9B1] rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                    </div>
                    <span className="text-sm text-gray-700">Monsieur</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="radio" 
                        name="gender" 
                        className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-[#26B9B1] transition-all"
                        checked={newClient.gender === 'Madame'}
                        onChange={() => setNewClient({...newClient, gender: 'Madame'})}
                      />
                      <div className="absolute w-2.5 h-2.5 bg-[#26B9B1] rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                    </div>
                    <span className="text-sm text-gray-700">Madame</span>
                  </label>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Prénom</label>
                    <input 
                      type="text" 
                      placeholder="Prénom"
                      className="w-full p-2.5 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                      value={newClient.firstName}
                      onChange={(e) => setNewClient({...newClient, firstName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Nom</label>
                    <input 
                      type="text" 
                      placeholder="Nom"
                      className="w-full p-2.5 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                      value={newClient.lastName}
                      onChange={(e) => setNewClient({...newClient, lastName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Date de naissance</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        className="w-full p-2.5 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1] appearance-none"
                        value={newClient.birthDate}
                        onChange={(e) => setNewClient({...newClient, birthDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Email</label>
                    <input 
                      type="email" 
                      placeholder="Email"
                      className="w-full p-2.5 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                      value={newClient.email}
                      onChange={(e) => setNewClient({...newClient, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Téléphone</label>
                    <div className="flex gap-2">
                      <div className="relative flex items-center border border-gray-200 rounded-sm px-2 bg-white">
                        <img src="https://flagcdn.com/w20/fr.png" alt="FR" className="w-5 h-auto mr-2" />
                        <span className="text-sm text-gray-700">+33</span>
                        <ChevronDown size={14} className="ml-1 text-gray-400" />
                      </div>
                      <input 
                        type="tel" 
                        placeholder="987654321"
                        className="flex-1 p-2.5 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                        value={newClient.phone}
                        onChange={(e) => setNewClient({...newClient, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Addresse - ligne 1</label>
                    <input 
                      type="text" 
                      placeholder="Addresse - ligne 1"
                      className="w-full p-2.5 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                      value={newClient.address1}
                      onChange={(e) => setNewClient({...newClient, address1: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Addresse - ligne 2</label>
                    <input 
                      type="text" 
                      placeholder="Addresse - ligne 2"
                      className="w-full p-2.5 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                      value={newClient.address2}
                      onChange={(e) => setNewClient({...newClient, address2: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Ville</label>
                    <input 
                      type="text" 
                      placeholder="Ville"
                      className="w-full p-2.5 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                      value={newClient.city}
                      onChange={(e) => setNewClient({...newClient, city: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Code postal</label>
                    <input 
                      type="text" 
                      placeholder="Code postal"
                      className="w-full p-2.5 border border-gray-200 rounded-sm text-sm outline-none focus:border-[#26B9B1]"
                      value={newClient.zipCode}
                      onChange={(e) => setNewClient({...newClient, zipCode: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-medium">Pays</label>
                    <div className="relative flex items-center border border-gray-200 rounded-sm px-3 py-2.5 bg-white cursor-pointer">
                      <img src="https://flagcdn.com/w20/fr.png" alt="FR" className="w-5 h-auto mr-2" />
                      <span className="text-sm text-gray-700 flex-1">FR</span>
                      <ChevronDown size={16} className="text-gray-400" />
                    </div>
                  </div>
                </div>

                {/* Toggles */}
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${newClient.newsletterEmail ? 'bg-[#26B9B1]' : 'bg-gray-300'}`}
                      onClick={() => setNewClient({...newClient, newsletterEmail: !newClient.newsletterEmail})}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${newClient.newsletterEmail ? 'translate-x-6' : 'translate-x-0'}`} />
                    </div>
                    <span className="text-sm text-gray-700">Abonnement newsletter email</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div 
                      className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${newClient.newsletterSms ? 'bg-[#26B9B1]' : 'bg-gray-300'}`}
                      onClick={() => setNewClient({...newClient, newsletterSms: !newClient.newsletterSms})}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${newClient.newsletterSms ? 'translate-x-6' : 'translate-x-0'}`} />
                    </div>
                    <span className="text-sm text-gray-700">Abonnement newsletter sms</span>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-6 py-2 border border-gray-200 rounded-sm text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Annuler
                </button>
                <button 
                  onClick={handleSaveClient}
                  className="px-6 py-2 bg-[#26B9B1] text-white rounded-sm text-sm font-medium hover:bg-[#1f9b94] transition-colors"
                >
                  {isEditing ? 'Enregistrer' : 'Ajouter'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
