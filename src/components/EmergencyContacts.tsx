import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserPlus, UserMinus, Phone, MessageSquare, Trash2, Heart } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  phone: string;
  isPrimary: boolean;
}

export default function EmergencyContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('sheshield_contacts');
    if (saved) {
      setContacts(JSON.parse(saved));
    } else {
      // Default initial contact info
      setContacts([
        { id: '1', name: 'Police Helpline', phone: '100', isPrimary: true },
        { id: '2', name: 'Women Helpline', phone: '1091', isPrimary: false }
      ]);
    }
  }, []);

  const saveContacts = (updated: Contact[]) => {
    setContacts(updated);
    localStorage.setItem('sheshield_contacts', JSON.stringify(updated));
  };

  const addContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone) return;

    const newContact: Contact = {
      id: Date.now().toString(),
      name: newName,
      phone: newPhone,
      isPrimary: contacts.length === 0
    };

    const updated = [...contacts, newContact];
    saveContacts(updated);
    setNewName('');
    setNewPhone('');
    setShowAddForm(false);
  };

  const deleteContact = (id: string) => {
    const updated = contacts.filter(c => c.id !== id);
    saveContacts(updated);
  };

  return (
    <div className="glass-panel p-6 relative overflow-hidden group">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
          <Heart size={14} className="text-primary shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
          Guardian Nodes
        </h4>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="text-white/40 hover:text-white p-1.5 rounded-full transition-colors border border-white/5 bg-white/5"
        >
          {showAddForm ? <UserMinus size={18} /> : <UserPlus size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {showAddForm && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={addContact}
            className="mb-6 overflow-hidden relative z-10"
          >
            <div className="space-y-3 p-5 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
              <input 
                type="text"
                placeholder="REGISTRATION NAME"
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-primary text-[10px] font-black tracking-widest text-white uppercase"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <input 
                type="tel"
                placeholder="CONTACT FREQUENCY (TEL)"
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-primary text-[10px] font-black tracking-widest text-white uppercase"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
              />
              <button 
                type="submit"
                className="w-full py-3 bg-primary text-white rounded-xl font-black uppercase tracking-widest text-[10px] shadow-[0_0_20px_rgba(239,68,68,0.3)]"
              >
                Sync New Guardian
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-3 relative z-10">
        {contacts.map((contact) => (
          <motion.div 
            layout
            key={contact.id}
            className="flex items-center justify-between p-4 bg-black/20 hover:bg-white/5 rounded-2xl transition-all border border-white/5 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/40 font-black border border-white/10 text-xs shadow-inner">
                {contact.name[0]}
              </div>
              <div>
                <h5 className="font-black text-white text-[11px] uppercase tracking-widest leading-none flex items-center gap-2">
                  {contact.name}
                  {contact.isPrimary && <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_5px_#ef4444] animate-pulse" />}
                </h5>
                <p className="text-[10px] text-white/30 mt-1.5 font-mono tracking-tighter uppercase">{contact.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <a href={`tel:${contact.phone}`} className="p-2.5 text-white/20 hover:text-white transition-colors bg-white/5 rounded-lg border border-white/5">
                <Phone size={16} />
              </a>
              <a href={`sms:${contact.phone}`} className="p-2.5 text-white/20 hover:text-secondary transition-colors bg-white/5 rounded-lg border border-white/5 ml-1">
                <MessageSquare size={16} />
              </a>
              {contact.id !== '1' && contact.id !== '2' && (
                <button 
                  onClick={() => deleteContact(contact.id)}
                  className="p-2.5 text-white/10 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
