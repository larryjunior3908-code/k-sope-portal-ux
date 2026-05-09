import React, { useState } from 'react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { mockStudents, mockStaff } from '@/mockData';
import { Plus, Users, GraduationCap, ShieldAlert, Lock, Save, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

export const AdministratorApp: React.FC = () => {
  const [students] = useState(mockStudents);
  const [staff] = useState(mockStaff);
  const { adminPin, updateAdminPin, schoolCode } = useAuth();
  
  const [currentPinInput, setCurrentPinInput] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPins, setShowPins] = useState(false);

  const handlePinChange = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (currentPinInput !== adminPin) {
      toast.error('Current PIN is incorrect');
      return;
    }
    
    if (newPin.length < 4) {
      toast.error('New PIN must be at least 4 characters');
      return;
    }
    
    if (newPin !== confirmPin) {
      toast.error('New PIN and confirmation do not match');
      return;
    }
    
    updateAdminPin(newPin);
    setCurrentPinInput('');
    setNewPin('');
    setConfirmPin('');
  };

  return (
    <div className="p-4 md:p-6 space-y-6 md:space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Administrator Console</h2>
          <p className="text-slate-500 text-sm md:text-base">Confidential School Management System</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" size="sm" className="flex-1 md:flex-none border-blue-200 text-blue-700 hover:bg-blue-50">
            <Plus className="w-4 h-4 mr-1" /> Add Record
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-blue-50 border-blue-100 shadow-sm">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-3 rounded-xl shadow-blue-200 shadow-lg"><Users className="text-white w-5 h-5" /></div>
              <div>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Total Students</p>
                <p className="text-2xl md:text-3xl font-bold text-blue-900">{students.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-emerald-50 border-emerald-100 shadow-sm">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="bg-emerald-600 p-3 rounded-xl shadow-emerald-200 shadow-lg"><GraduationCap className="text-white w-5 h-5" /></div>
              <div>
                <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Total Staff</p>
                <p className="text-2xl md:text-3xl font-bold text-emerald-900">{staff.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-amber-50 border-amber-100 shadow-sm hidden sm:block">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="bg-amber-600 p-3 rounded-xl shadow-amber-200 shadow-lg"><ShieldAlert className="text-white w-5 h-5" /></div>
              <div>
                <p className="text-xs font-bold text-amber-600 uppercase tracking-wider">Security Status</p>
                <p className="text-2xl md:text-3xl font-bold text-amber-900">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="students" className="w-full">
        <div className="overflow-x-auto pb-2">
          <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-slate-100 p-1 text-slate-500">
            <TabsTrigger value="students">Learner Details</TabsTrigger>
            <TabsTrigger value="staff">Staff Directory</TabsTrigger>
            <TabsTrigger value="confidential">School Info & Security</TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="students" className="mt-4">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Enrolled Learners</CardTitle>
            </CardHeader>
            <CardContent className="px-0 md:px-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/50">
                      <TableHead className="w-[120px]">Adm No</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead className="hidden md:table-cell">Parent</TableHead>
                      <TableHead className="hidden md:table-cell">Contact</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => (
                      <TableRow key={student.id} className="hover:bg-slate-50/50">
                        <TableCell className="font-mono font-bold text-blue-700">{student.admissionNo}</TableCell>
                        <TableCell className="font-medium">{student.name}</TableCell>
                        <TableCell>{student.class}</TableCell>
                        <TableCell className="hidden md:table-cell">{student.parentName}</TableCell>
                        <TableCell className="hidden md:table-cell">{student.contact}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="staff" className="mt-4">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>School Staff</CardTitle>
            </CardHeader>
            <CardContent className="px-0 md:px-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/50">
                      <TableHead>Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead className="hidden md:table-cell">Contact</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {staff.map((member) => (
                      <TableRow key={member.id} className="hover:bg-slate-50/50">
                        <TableCell className="font-medium">{member.name}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {member.role}
                          </span>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{member.contact}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="confidential" className="mt-4 space-y-6">
          <Card className="border-red-100 bg-red-50/5 shadow-sm">
            <CardHeader>
              <CardTitle className="text-red-800 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" /> Secure School Information
              </CardTitle>
              <CardDescription>Sensitive administrative details and registration data.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-xl bg-white shadow-sm">
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">School Registration</p>
                  <p className="font-mono mt-1 text-slate-900 font-bold">CERT/SCH/2024/0991</p>
                </div>
                <div className="p-4 border rounded-xl bg-white shadow-sm">
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Current Parent Access Code</p>
                  <p className="font-mono mt-1 text-blue-600 font-bold text-lg">{schoolCode}</p>
                </div>
                <div className="p-4 border rounded-xl bg-white shadow-sm">
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Operational Bank Accounts</p>
                  <div className="space-y-1 mt-2">
                    <p className="text-sm flex justify-between"><span className="text-slate-600">KCB Main:</span> <span className="font-mono font-semibold">1234455667</span></p>
                    <p className="text-sm flex justify-between"><span className="text-slate-600">Equity Fees:</span> <span className="font-mono font-semibold">9988776655</span></p>
                  </div>
                </div>
                <div className="p-4 border rounded-xl bg-white shadow-sm">
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Regulatory Auditor</p>
                  <p className="text-sm mt-1 font-medium">Kenyan School Audit Services Ltd</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-slate-700" /> Administrator Security
              </CardTitle>
              <CardDescription>Update your administrator login PIN regularly for better security.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePinChange} className="space-y-6 max-w-md">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Current Administrator PIN</label>
                    <div className="relative">
                      <Input 
                        type={showPins ? "text" : "password"}
                        placeholder="Enter current PIN"
                        value={currentPinInput}
                        onChange={(e) => setCurrentPinInput(e.target.value)}
                        required
                        className="pr-10"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPins(!showPins)}
                        className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        {showPins ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">New PIN</label>
                      <Input 
                        type={showPins ? "text" : "password"}
                        placeholder="Min 4 chars"
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Confirm New PIN</label>
                      <Input 
                        type={showPins ? "text" : "password"}
                        placeholder="Repeat new PIN"
                        value={confirmPin}
                        onChange={(e) => setConfirmPin(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
                
                <Button type="submit" className="w-full sm:w-auto bg-slate-900 hover:bg-black font-semibold">
                  <Save className="w-4 h-4 mr-2" /> Update Security PIN
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};