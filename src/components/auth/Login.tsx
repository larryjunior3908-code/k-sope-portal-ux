import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { GraduationCap, ShieldCheck, Key, UserRound } from 'lucide-react';
import { toast } from 'sonner';

export const Login: React.FC = () => {
  const { login, adminPin, schoolCode } = useAuth();
  const [adminCode, setAdminCode] = useState('');
  const [parentCode, setParentCode] = useState('');
  const [teacherCode, setTeacherCode] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminCode === adminPin) {
      login('admin');
      toast.success('Admin login successful');
    } else {
      toast.error('Invalid admin credentials');
    }
  };

  const handleParentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (parentCode.toUpperCase() === schoolCode) {
      login('parent');
      toast.success('Welcome Parent!');
    } else {
      toast.error('Invalid school code');
    }
  };

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (teacherCode.toUpperCase() === schoolCode) {
      login('teacher');
      toast.success('Welcome Teacher!');
    } else {
      toast.error('Invalid teacher access code');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4" 
         style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://storage.googleapis.com/dala-prod-public-storage/generated-images/0ee9b380-cd90-4f68-be33-25b82fea32c9/school-background-45b1baf7-1778351975761.webp)`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <Card className="w-full max-w-md backdrop-blur-sm bg-white/90 shadow-xl border-t-4 border-t-blue-600">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-lg">
            < GraduationCap className="text-white w-10 h-10" />
          </div>
          <CardTitle className="text-3xl font-bold text-blue-900 tracking-tight">K-SCOPE</CardTitle>
          <CardDescription className="font-medium">School Management & Communication</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="parent" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 p-1 bg-slate-100 rounded-lg">
              <TabsTrigger value="parent" className="text-xs data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all">Parent</TabsTrigger>
              <TabsTrigger value="teacher" className="text-xs data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all">Teacher</TabsTrigger>
              <TabsTrigger value="admin" className="text-xs data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all">Admin</TabsTrigger>
            </TabsList>
            
            <TabsContent value="parent" className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <form onSubmit={handleParentLogin} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Enter School Code</label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input 
                      placeholder={`e.g. ${schoolCode}`} 
                      className="pl-10 h-11 border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                      value={parentCode}
                      onChange={(e) => setParentCode(e.target.value)}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full h-11 bg-blue-600 hover:bg-blue-700 font-semibold shadow-md transition-all active:scale-[0.98]">Access School Portal</Button>
              </form>
            </TabsContent>

            <TabsContent value="teacher" className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <form onSubmit={handleTeacherLogin} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Teacher Access Code</label>
                  <div className="relative">
                    <UserRound className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input 
                      placeholder={`Enter ${schoolCode}`}
                      className="pl-10 h-11 border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                      value={teacherCode}
                      onChange={(e) => setTeacherCode(e.target.value)}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 font-semibold shadow-md transition-all active:scale-[0.98]">Teacher Login</Button>
              </form>
            </TabsContent>

            <TabsContent value="admin" className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <form onSubmit={handleAdminLogin} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Administrator Access</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input 
                      type="password"
                      placeholder="Enter Admin PIN" 
                      className="pl-10 h-11 border-slate-200 focus:border-slate-800 focus:ring-slate-800/20"
                      value={adminCode}
                      onChange={(e) => setAdminCode(e.target.value)}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full h-11 bg-slate-800 hover:bg-slate-900 font-semibold shadow-md transition-all active:scale-[0.98]">Login as Admin</Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 text-center py-6 border-t mt-2">
          <p className="text-sm italic text-slate-600">Developed for secure school communications</p>
          <div className="mt-2 pt-2 border-t border-slate-100 w-full">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
              © {new Date().getFullYear()} K-SCOPE. All rights reserved.
            </p>
            <p className="text-[9px] text-slate-400">
              Unauthorized copying or reproduction is strictly prohibited.
            </p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};