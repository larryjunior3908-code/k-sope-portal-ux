import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { mockEvents } from '@/mockData';
import { Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export const EventsApp: React.FC = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">School Gallery & Events</h2>
        <p className="text-slate-500">Capture the memories of our school journey</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockEvents.map((event, idx) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={event.imageUrl} 
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 text-xs font-medium opacity-80 mb-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                  <h3 className="text-xl font-bold leading-tight">{event.title}</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-slate-600 text-sm line-clamp-2 mb-4">
                  {event.description}
                </p>
                <div className="flex items-center text-xs text-blue-600 font-semibold uppercase tracking-wider">
                  <MapPin className="w-3 h-3 mr-1" /> Main Campus Hall
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};