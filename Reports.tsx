import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Share2,
  MoreHorizontal,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  Filter,
  Search,
  Plus,
  Users,
  DollarSign,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';


const reports = [
  {
    id: 1,
    name: 'Monthly Revenue Report',
    description: 'Comprehensive revenue analysis for January 2026',
    type: 'revenue',
    status: 'ready',
    createdAt: '2026-02-01',
    size: '2.4 MB',
    format: 'PDF',
  },
  {
    id: 2,
    name: 'User Acquisition Analysis',
    description: 'Channel performance and user growth metrics',
    type: 'analytics',
    status: 'ready',
    createdAt: '2026-01-28',
    size: '1.8 MB',
    format: 'XLSX',
  },
  {
    id: 3,
    name: 'Q4 2025 Financial Summary',
    description: 'Quarterly financial performance overview',
    type: 'financial',
    status: 'generating',
    createdAt: '2026-02-08',
    size: '-',
    format: 'PDF',
  },
  {
    id: 4,
    name: 'Customer Churn Report',
    description: 'Analysis of customer retention and churn rates',
    type: 'analytics',
    status: 'ready',
    createdAt: '2026-01-15',
    size: '956 KB',
    format: 'PDF',
  },
  {
    id: 5,
    name: 'Marketing Campaign Performance',
    description: 'ROI analysis for Q1 marketing campaigns',
    type: 'marketing',
    status: 'scheduled',
    createdAt: '2026-02-10',
    size: '-',
    format: 'PDF',
  },
  {
    id: 6,
    name: 'Product Usage Analytics',
    description: 'Feature adoption and user engagement metrics',
    type: 'analytics',
    status: 'ready',
    createdAt: '2026-01-20',
    size: '3.2 MB',
    format: 'XLSX',
  },
];

const reportTemplates = [
  {
    id: 1,
    name: 'Revenue Dashboard',
    description: 'Track revenue, MRR, and ARR metrics',
    icon: DollarSign,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 2,
    name: 'User Analytics',
    description: 'User growth, engagement, and retention',
    icon: Users,
    color: 'from-violet-500 to-purple-500',
  },
  {
    id: 3,
    name: 'Performance Metrics',
    description: 'System performance and uptime reports',
    icon: BarChart3,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 4,
    name: 'Custom Report',
    description: 'Build a custom report from scratch',
    icon: Plus,
    color: 'from-slate-500 to-slate-600',
  },
];

const scheduledReports = [
  {
    id: 1,
    name: 'Weekly Performance Summary',
    frequency: 'Weekly',
    nextRun: '2026-02-15',
    recipients: 'team@company.com',
    status: 'active',
  },
  {
    id: 2,
    name: 'Monthly Financial Report',
    frequency: 'Monthly',
    nextRun: '2026-03-01',
    recipients: 'finance@company.com',
    status: 'active',
  },
  {
    id: 3,
    name: 'Quarterly Board Report',
    frequency: 'Quarterly',
    nextRun: '2026-04-01',
    recipients: 'board@company.com',
    status: 'paused',
  },
];

export default function Reports() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filteredReports = reports.filter(report =>
    report.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case 'generating':
        return <Clock className="w-4 h-4 text-amber-500" />;
      case 'scheduled':
        return <Calendar className="w-4 h-4 text-blue-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-slate-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return <Badge variant="secondary" className="text-emerald-600">Ready</Badge>;
      case 'generating':
        return <Badge variant="secondary" className="text-amber-600">Generating...</Badge>;
      case 'scheduled':
        return <Badge variant="secondary" className="text-blue-600">Scheduled</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Reports</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Generate, schedule, and manage your business reports.</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-violet-600 hover:bg-violet-700">
              <Plus className="w-4 h-4" />
              Create Report
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Report</DialogTitle>
              <DialogDescription>Choose a template or start from scratch</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              {reportTemplates.map((template) => (
                <button
                  key={template.id}
                  className="flex flex-col items-start p-4 border rounded-lg hover:border-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors text-left"
                  onClick={() => setIsCreateDialogOpen(false)}
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${template.color} flex items-center justify-center mb-3`}>
                    <template.icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-medium">{template.name}</h4>
                  <p className="text-sm text-slate-500 mt-1">{template.description}</p>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <TabsList>
            <TabsTrigger value="all">All Reports</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="space-y-6">
          {/* Report Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report, index) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-violet-600" />
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(report.status)}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share2 className="w-4 h-4 mr-2" />
                              Share
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{report.name}</h3>
                    <p className="text-sm text-slate-500 mb-4">{report.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getStatusBadge(report.status)}
                        <Badge variant="outline">{report.format}</Badge>
                      </div>
                      <span className="text-xs text-slate-500">{report.size}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-3">Created {report.createdAt}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>Automatically generated reports on a schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scheduledReports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-violet-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{report.name}</h4>
                        <p className="text-sm text-slate-500">
                          {report.frequency} • Next: {report.nextRun} • {report.recipients}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={report.status === 'active' ? 'default' : 'secondary'}>
                        {report.status === 'active' ? 'Active' : 'Paused'}
                      </Badge>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reportTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-lg transition-all cursor-pointer hover:border-violet-500">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${template.color} flex items-center justify-center mb-4`}>
                      <template.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{template.name}</h3>
                    <p className="text-sm text-slate-500">{template.description}</p>
                    <Button className="w-full mt-4" variant="outline">
                      Use Template
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
