import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from 'recharts';
import {
  Calendar,
  Download,
  Filter,
  TrendingUp,
  Users,
  Eye,
  MousePointer,
  Clock,
  Globe,
  Smartphone,
  Monitor
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Extended mock data
const dailyData = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  visitors: Math.floor(Math.random() * 3000) + 1000,
  pageViews: Math.floor(Math.random() * 5000) + 2000,
  bounceRate: Math.floor(Math.random() * 30) + 40,
  avgDuration: Math.floor(Math.random() * 180) + 120,
}));

const conversionFunnel = [
  { stage: 'Visitors', count: 10000, percentage: 100 },
  { stage: 'Product Views', count: 6500, percentage: 65 },
  { stage: 'Add to Cart', count: 2800, percentage: 28 },
  { stage: 'Checkout', count: 1200, percentage: 12 },
  { stage: 'Purchase', count: 450, percentage: 4.5 },
];

const deviceData = [
  { device: 'Desktop', users: 4500, sessions: 6200, bounceRate: 35 },
  { device: 'Mobile', users: 3800, sessions: 5100, bounceRate: 48 },
  { device: 'Tablet', users: 1200, sessions: 1800, bounceRate: 42 },
];

const geoData = [
  { country: 'United States', users: 8500, sessions: 12000, conversion: 4.2 },
  { country: 'United Kingdom', users: 3200, sessions: 4500, conversion: 3.8 },
  { country: 'Germany', users: 2800, sessions: 3900, conversion: 3.5 },
  { country: 'France', users: 2100, sessions: 2900, conversion: 3.1 },
  { country: 'Canada', users: 1900, sessions: 2600, conversion: 4.0 },
];

const performanceMetrics = [
  { metric: 'Page Load', current: 1.2, target: 1.0, unit: 's' },
  { metric: 'Time to Interactive', current: 2.1, target: 1.5, unit: 's' },
  { metric: 'First Contentful Paint', current: 0.8, target: 0.6, unit: 's' },
  { metric: 'Cumulative Layout Shift', current: 0.05, target: 0.1, unit: '' },
];

const radarData = [
  { subject: 'Traffic', A: 120, B: 110, fullMark: 150 },
  { subject: 'Conversion', A: 98, B: 130, fullMark: 150 },
  { subject: 'Engagement', A: 86, B: 130, fullMark: 150 },
  { subject: 'Retention', A: 99, B: 100, fullMark: 150 },
  { subject: 'Revenue', A: 85, B: 90, fullMark: 150 },
  { subject: 'Satisfaction', A: 65, B: 85, fullMark: 150 },
];

export default function Analytics() {
  const [dateRange, setDateRange] = useState('30d');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Analytics</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Deep dive into your business metrics.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Visitors', value: '12,345', change: '+15.3%', icon: Users, color: 'blue' },
          { label: 'Page Views', value: '45,678', change: '+8.7%', icon: Eye, color: 'violet' },
          { label: 'Click-through Rate', value: '3.24%', change: '+2.1%', icon: MousePointer, color: 'emerald' },
          { label: 'Avg. Session Duration', value: '4m 32s', change: '+12.5%', icon: Clock, color: 'amber' },
        ].map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{metric.label}</p>
                    <p className="text-2xl font-bold mt-1">{metric.value}</p>
                    <Badge variant="secondary" className="mt-2 text-emerald-600">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {metric.change}
                    </Badge>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-${metric.color}-100 flex items-center justify-center`}>
                    <metric.icon className={`w-6 h-6 text-${metric.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Charts */}
      <Tabs defaultValue="traffic" className="space-y-6">
        <TabsList>
          <TabsTrigger value="traffic">Traffic</TabsTrigger>
          <TabsTrigger value="conversion">Conversion</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="traffic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Traffic Overview</CardTitle>
              <CardDescription>Daily visitors and page views</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="visitors"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="pageViews"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Device Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Device Breakdown</CardTitle>
                <CardDescription>Traffic by device type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {deviceData.map((device) => (
                    <div key={device.device} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        {device.device === 'Desktop' ? <Monitor className="w-5 h-5 text-slate-600" /> :
                         device.device === 'Mobile' ? <Smartphone className="w-5 h-5 text-slate-600" /> :
                         <Globe className="w-5 h-5 text-slate-600" />}
                        <div>
                          <p className="font-medium">{device.device}</p>
                          <p className="text-sm text-slate-500">{device.sessions.toLocaleString()} sessions</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{device.users.toLocaleString()}</p>
                        <p className="text-sm text-slate-500">{device.bounceRate}% bounce</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Geographic Distribution</CardTitle>
                <CardDescription>Top countries by traffic</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {geoData.map((country, index) => (
                    <div key={country.country} className="flex items-center gap-4">
                      <span className="w-6 text-sm text-slate-500">#{index + 1}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium">{country.country}</span>
                          <span className="text-sm text-slate-500">{country.users.toLocaleString()} users</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-violet-500 rounded-full"
                            style={{ width: `${(country.users / 8500) * 100}%` }}
                          />
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-emerald-600">
                        {country.conversion}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="conversion" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Conversion Funnel</CardTitle>
                <CardDescription>User journey from visit to purchase</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {conversionFunnel.map((stage, index) => (
                    <div key={stage.stage} className="relative">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{stage.stage}</span>
                        <div className="text-right">
                          <span className="font-bold">{stage.count.toLocaleString()}</span>
                          <span className="text-sm text-slate-500 ml-2">({stage.percentage}%)</span>
                        </div>
                      </div>
                      <div className="h-8 bg-slate-100 dark:bg-slate-700 rounded-lg overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${stage.percentage}%` }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-lg"
                        />
                      </div>
                      {index < conversionFunnel.length - 1 && (
                        <div className="flex justify-center my-2">
                          <div className="text-xs text-slate-500">
                            ↓ {Math.round((conversionFunnel[index + 1].percentage / stage.percentage) * 100)}% conversion
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Radar</CardTitle>
                <CardDescription>Key metrics comparison</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} />
                    <Radar
                      name="Current Period"
                      dataKey="A"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.3}
                    />
                    <Radar
                      name="Previous Period"
                      dataKey="B"
                      stroke="#06b6d4"
                      fill="#06b6d4"
                      fillOpacity={0.3}
                    />
                    <Legend />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Engagement</CardTitle>
              <CardDescription>Bounce rate and session duration over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                  <YAxis yAxisId="left" stroke="#94a3b8" fontSize={12} />
                  <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="bounceRate" fill="#f59e0b" name="Bounce Rate %" />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="avgDuration"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Avg Duration (s)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {performanceMetrics.map((metric) => (
              <Card key={metric.metric}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-medium">{metric.metric}</span>
                    <Badge variant={metric.current <= metric.target ? 'default' : 'secondary'}>
                      {metric.current <= metric.target ? 'Good' : 'Needs Improvement'}
                    </Badge>
                  </div>
                  <div className="flex items-end gap-2 mb-2">
                    <span className="text-3xl font-bold">{metric.current}</span>
                    <span className="text-sm text-slate-500 mb-1">{metric.unit}</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Target: {metric.target}{metric.unit}</span>
                      <span className="text-slate-500">
                        {Math.round((metric.current / metric.target) * 100)}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          metric.current <= metric.target ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${Math.min((metric.current / metric.target) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
