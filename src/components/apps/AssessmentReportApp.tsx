import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { mockResults } from '@/mockData';
import { useAuth } from '@/hooks/useAuth';
import { Search, Download, Plus } from 'lucide-react';

export const AssessmentReportApp: React.FC = () => {
  const { user } = useAuth();
  const [searchNo, setSearchNo] = useState('');
  const [foundResult, setFoundResult] = useState<any>(null);

  const handleSearch = () => {
    const result = mockResults.find(r => r.admissionNo.toUpperCase() === searchNo.toUpperCase());
    setFoundResult(result);
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'staff';

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Assessment Reports</h2>
          <p className="text-slate-500 text-sm">View and manage student performance</p>
        </div>
      </div>

      {!isAdmin && (
        <Card className="border-blue-100 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">View Child's Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Enter Student Admission Number" 
                  className="pl-10"
                  value={searchNo}
                  onChange={(e) => setSearchNo(e.target.value)}
                />
              </div>
              <Button onClick={handleSearch} className="bg-blue-600">Search</Button>
            </div>

            {foundResult ? (
              <div className="mt-6 border rounded-lg p-6 bg-slate-50 animate-in zoom-in-95 duration-300">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-blue-900">Official Result Slip</h3>
                    <p className="text-slate-500">{foundResult.className} | {foundResult.term} {foundResult.year}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" /> PDF
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead className="text-right">Score</TableHead>
                      <TableHead className="text-right">Grade</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {foundResult.subjects.map((sub: any, idx: number) => (
                      <TableRow key={idx}>
                        <TableCell className="font-medium">{sub.name}</TableCell>
                        <TableCell className="text-right">{sub.score}</TableCell>
                        <TableCell className="text-right">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            sub.grade === 'A' ? 'bg-emerald-100 text-emerald-700' : 
                            sub.grade === 'B' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100'
                          }`}>
                            {sub.grade}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : searchNo && (
              <div className="text-center py-10 text-slate-400">
                <p>No results found for admission number "{searchNo}"</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {isAdmin && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>All Student Results</CardTitle>
            <Button variant="outline" size="sm"><Plus className="w-4 h-4 mr-1" /> Add Result</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Admission No</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Avg Score</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockResults.map((res, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{res.admissionNo}</TableCell>
                    <TableCell>{res.className}</TableCell>
                    <TableCell>
                      {Math.round(res.subjects.reduce((a, b) => a + b.score, 0) / res.subjects.length)}%
                    </TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold">PUBLISHED</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">View Details</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
};