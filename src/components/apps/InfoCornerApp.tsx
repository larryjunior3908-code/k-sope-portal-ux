import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockMessages } from '@/mockData';
import { useAuth } from '@/hooks/useAuth';
import { Send, Megaphone, Phone, MessageSquare, UserCircle } from 'lucide-react';
import { toast } from 'sonner';

export const InfoCornerApp: React.FC = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now().toString(),
      sender: user?.name || 'Anonymous',
      role: user?.role || 'parent',
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, msg]);
    setNewMessage('');
    toast.success('Message sent to administration');
  };

  const handleCall = () => {
    toast.info('Initiating secure call to School Administration...');
  };

  return (
    <div className="p-4 h-[calc(100vh-120px)] flex flex-col md:flex-row gap-4">
      {/* Announcements Sidebar */}
      <div className="w-full md:w-80 flex flex-col gap-4">
        <Card className="bg-blue-600 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Megaphone className="w-4 h-4" /> School Bulletins
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {messages.filter(m => m.isAnnouncement).map(m => (
              <div key={m.id} className="p-3 bg-white/10 rounded-lg text-xs">
                <p className="font-bold mb-1">{m.sender}</p>
                <p className="opacity-90">{m.content}</p>
                <p className="mt-2 opacity-50 text-[10px]">{m.timestamp}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Button onClick={handleCall} className="w-full bg-emerald-600 hover:bg-emerald-700 h-12">
          <Phone className="w-4 h-4 mr-2" /> Contact Admin
        </Button>
      </div>

      {/* Messaging Area */}
      <Card className="flex-1 flex flex-col min-h-0">
        <CardHeader className="border-b">
          <CardTitle className="text-lg flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-600" /> Help Desk & Communication
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden p-0 flex flex-col">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.filter(m => !m.isAnnouncement).map((m) => (
                <div key={m.id} className={`flex ${m.sender === user?.name ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    m.sender === user?.name 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-slate-100 text-slate-800 rounded-tl-none'
                  }`}>
                    <div className="flex items-center gap-2 mb-1">
                      <UserCircle className="w-3 h-3 opacity-70" />
                      <span className="text-[10px] font-bold uppercase">{m.sender}</span>
                    </div>
                    <p className="text-sm">{m.content}</p>
                    <p className={`text-[9px] mt-1 text-right opacity-60`}>{m.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          
          <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2">
            <Input 
              placeholder="Type your message..." 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="focus-visible:ring-blue-600"
            />
            <Button type="submit" size="icon" className="bg-blue-600 shrink-0">
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};