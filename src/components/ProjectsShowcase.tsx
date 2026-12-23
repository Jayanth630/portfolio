import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Database,
  ExternalLink,
  Plus,
  RefreshCw,
  Search,
  Server,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

type HealthStatus = 'healthy' | 'degraded' | 'failed';

interface MonitoredEndpoint {
  id: string;
  name: string;
  method: 'GET' | 'POST';
  path: string;
  status: HealthStatus;
  latencyMs: number;
  uptime: number;
  history: number[];
}

interface EmployeeRecord {
  id: string;
  name: string;
  department: 'AI & Data' | 'Backend' | 'Operations';
  role: string;
  status: 'Active' | 'On Leave';
}

const INITIAL_ENDPOINTS: MonitoredEndpoint[] = [
  {
    id: 'ep-1',
    name: 'Auth Gateway',
    method: 'POST',
    path: '/api/v1/auth/token',
    status: 'healthy',
    latencyMs: 42,
    uptime: 99.98,
    history: [38, 44, 41, 45, 39, 42],
  },
  {
    id: 'ep-2',
    name: 'Employee Records API',
    method: 'GET',
    path: '/api/v1/employees',
    status: 'healthy',
    latencyMs: 68,
    uptime: 99.91,
    history: [64, 71, 66, 63, 70, 68],
  },
  {
    id: 'ep-3',
    name: 'ML Inference Service',
    method: 'POST',
    path: '/api/v1/ml/predict',
    status: 'degraded',
    latencyMs: 312,
    uptime: 98.4,
    history: [120, 145, 220, 295, 340, 312],
  },
  {
    id: 'ep-4',
    name: 'Webhook Dispatcher',
    method: 'POST',
    path: '/api/v1/webhooks/notify',
    status: 'failed',
    latencyMs: 0,
    uptime: 94.2,
    history: [88, 92, 110, 480, 0, 0],
  },
];

const INITIAL_EMPLOYEES: EmployeeRecord[] = [
  {
    id: 'EMP-101',
    name: 'Jayanth Sai',
    department: 'AI & Data',
    role: 'AI/ML Engineer',
    status: 'Active',
  },
  {
    id: 'EMP-102',
    name: 'Ananya Rao',
    department: 'Backend',
    role: 'Flask API Developer',
    status: 'Active',
  },
  {
    id: 'EMP-103',
    name: 'Karthik Varma',
    department: 'Operations',
    role: 'Systems Analyst',
    status: 'On Leave',
  },
  {
    id: 'EMP-104',
    name: 'Meera Krishnan',
    department: 'AI & Data',
    role: 'NLP Specialist',
    status: 'Active',
  },
];

function StatusBadge({ status }: { status: HealthStatus }) {
  if (status === 'healthy') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
        <CheckCircle2 className="h-3 w-3" /> Healthy
      </span>
    );
  }
  if (status === 'degraded') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-300">
        <AlertTriangle className="h-3 w-3" /> Degraded
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-rose-300">
      <XCircle className="h-3 w-3" /> Failed
    </span>
  );
}

export function ProjectsShowcase() {
  const [activeProject, setActiveProject] = useState<'api-sentinel' | 'employee-management'>(
    'api-sentinel',
  );

  // API Sentinel Interactive Simulator state
  const [endpoints, setEndpoints] = useState<MonitoredEndpoint[]>(INITIAL_ENDPOINTS);
  const [selectedEndpointId, setSelectedEndpointId] = useState<string>('ep-1');
  const [isChecking, setIsChecking] = useState(false);

  // Employee Management System Interactive Demo state
  const [employees, setEmployees] = useState<EmployeeRecord[]>(INITIAL_EMPLOYEES);
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState<'All' | 'AI & Data' | 'Backend' | 'Operations'>('All');
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newDept, setNewDept] = useState<'AI & Data' | 'Backend' | 'Operations'>('Backend');
  const [formError, setFormError] = useState('');
  const [apiLogs, setApiLogs] = useState<string[]>([
    'GET /api/employees -> 200 OK (4 records)',
  ]);

  const project = PROJECTS.find((p) => p.id === activeProject) ?? PROJECTS[0];
  const selectedEndpoint = endpoints.find((e) => e.id === selectedEndpointId) ?? endpoints[0];

  const runHealthCheck = () => {
    setIsChecking(true);
    setTimeout(() => {
      setEndpoints((prev) =>
        prev.map((ep) => {
          const jitter = Math.floor(Math.random() * 35) - 12;
          if (ep.id === 'ep-4') {
            // Toggle recovery simulation on webhook
            const recovered = ep.status === 'failed';
            const nextLatency = recovered ? 74 : 0;
            return {
              ...ep,
              status: recovered ? 'healthy' : 'failed',
              latencyMs: nextLatency,
              uptime: recovered ? 96.4 : 94.2,
              history: [...ep.history.slice(1), nextLatency],
            };
          }
          const base = ep.status === 'degraded' ? 280 : 52;
          const nextLatency = Math.max(22, base + jitter);
          const nextStatus: HealthStatus =
            nextLatency > 220 ? 'degraded' : 'healthy';
          return {
            ...ep,
            status: nextStatus,
            latencyMs: nextLatency,
            history: [...ep.history.slice(1), nextLatency],
          };
        }),
      );
      setIsChecking(false);
    }, 350);
  };

  const toggleEndpointFailure = (id: string) => {
    setEndpoints((prev) =>
      prev.map((ep) => {
        if (ep.id !== id) return ep;
        const nextStatus: HealthStatus =
          ep.status === 'healthy' ? 'degraded' : ep.status === 'degraded' ? 'failed' : 'healthy';
        const nextLatency = nextStatus === 'healthy' ? 48 : nextStatus === 'degraded' ? 295 : 0;
        return {
          ...ep,
          status: nextStatus,
          latencyMs: nextLatency,
          history: [...ep.history.slice(1), nextLatency],
        };
      }),
    );
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesDept = deptFilter === 'All' || emp.department === deptFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      emp.name.toLowerCase().includes(q) ||
      emp.role.toLowerCase().includes(q) ||
      emp.id.toLowerCase().includes(q);
    return matchesDept && matchesQuery;
  });

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newRole.trim()) {
      setFormError('Validation error: Name and Role are required.');
      return;
    }
    setFormError('');
    const nextId = `EMP-${101 + employees.length + Math.floor(Math.random() * 50)}`;
    const record: EmployeeRecord = {
      id: nextId,
      name: newName.trim(),
      role: newRole.trim(),
      department: newDept,
      status: 'Active',
    };
    setEmployees((prev) => [record, ...prev]);
    setApiLogs((prev) => [`POST /api/employees (${nextId}) -> 201 Created`, ...prev.slice(0, 3)]);
    setNewName('');
    setNewRole('');
  };

  const handleDeleteEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    setApiLogs((prev) => [`DELETE /api/employees/${id} -> 200 OK`, ...prev.slice(0, 3)]);
  };

  const handleToggleEmployeeStatus = (id: string) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id
          ? { ...emp, status: emp.status === 'Active' ? 'On Leave' : 'Active' }
          : emp,
      ),
    );
    setApiLogs((prev) => [`PUT /api/employees/${id} -> 200 Updated`, ...prev.slice(0, 3)]);
  };

  const healthyCount = endpoints.filter((e) => e.status === 'healthy').length;
  const degradedCount = endpoints.filter((e) => e.status === 'degraded').length;
  const failedCount = endpoints.filter((e) => e.status === 'failed').length;

  return (
    <section id="projects" className="border-t border-white/6 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Featured Engineering Work
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Projects & Interactive Demos
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Inspect the architecture behind my Python & Flask systems—and test live interactive UI
              simulations of both platforms directly below.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-white/10 bg-[#0B0F17] p-1">
            {PROJECTS.map((item) => {
              const active = item.id === activeProject;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveProject(item.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-emerald-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Project Details Column */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
                  {project.badge}
                </span>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition hover:text-emerald-300"
                >
                  Repository <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <h3 className="mt-4 font-[var(--font-display)] text-2xl font-bold text-white">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-emerald-300">{project.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>

              <div className="mt-6 space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Key Engineering Highlights
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-white/8 pt-5">
              <div className="grid grid-cols-3 gap-2">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-white/6 bg-white/[0.02] p-2.5"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-mono text-xs font-semibold text-slate-100">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/8 bg-[#07090D] px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Demo Column */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6 lg:col-span-7">
            {activeProject === 'api-sentinel' ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                      <Activity className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        API Sentinel — Live Health Monitor
                      </h4>
                      <p className="font-mono text-[11px] text-slate-400">
                        Interactive UI simulation · Click any endpoint to cycle state
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={runHealthCheck}
                    disabled={isChecking}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-3 py-1.5 font-mono text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/25 disabled:opacity-60"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isChecking ? 'animate-spin' : ''}`} />
                    {isChecking ? 'Polling...' : 'Run Health Check'}
                  </button>
                </div>

                {/* Summary counters */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
                    <span className="font-mono text-[11px] text-emerald-300">HEALTHY</span>
                    <p className="mt-1 font-mono text-xl font-bold text-white">{healthyCount}</p>
                  </div>
                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
                    <span className="font-mono text-[11px] text-amber-300">DEGRADED</span>
                    <p className="mt-1 font-mono text-xl font-bold text-white">{degradedCount}</p>
                  </div>
                  <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3">
                    <span className="font-mono text-[11px] text-rose-300">FAILED</span>
                    <p className="mt-1 font-mono text-xl font-bold text-white">{failedCount}</p>
                  </div>
                </div>

                {/* Endpoints list */}
                <div className="mt-4 space-y-2.5">
                  {endpoints.map((ep) => {
                    const isSelected = ep.id === selectedEndpoint.id;
                    return (
                      <div
                        key={ep.id}
                        onClick={() => setSelectedEndpointId(ep.id)}
                        className={`cursor-pointer rounded-xl border p-3.5 transition ${
                          isSelected
                            ? 'border-emerald-500/45 bg-white/[0.05]'
                            : 'border-white/8 bg-[#07090D]/70 hover:border-white/20'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                              {ep.method}
                            </span>
                            <div>
                              <p className="text-sm font-medium text-white">{ep.name}</p>
                              <p className="font-mono text-xs text-slate-400">{ep.path}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="text-right font-mono text-xs">
                              <p className="text-slate-200">
                                {ep.latencyMs > 0 ? `${ep.latencyMs} ms` : 'Timeout'}
                              </p>
                              <p className="text-[11px] text-slate-400">{ep.uptime}% uptime</p>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleEndpointFailure(ep.id);
                              }}
                              title="Cycle Healthy / Degraded / Failed"
                            >
                              <StatusBadge status={ep.status} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Selected endpoint latency bars */}
                <div className="mt-4 rounded-xl border border-white/8 bg-[#06080C] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-mono text-slate-300">
                      <Server className="h-3.5 w-3.5 text-emerald-400" />
                      Latency Telemetry: {selectedEndpoint.path}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      Last 6 probes (ms)
                    </span>
                  </div>
                  <div className="mt-3 flex h-16 items-end gap-2">
                    {selectedEndpoint.history.map((val, idx) => {
                      const heightPct = val === 0 ? 12 : Math.min(100, Math.max(18, (val / 360) * 100));
                      const barColor =
                        val === 0
                          ? 'bg-rose-500/80'
                          : val > 220
                            ? 'bg-amber-400/85'
                            : 'bg-emerald-400/85';
                      return (
                        <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                          <div className="flex h-12 w-full items-end rounded bg-white/[0.03] p-0.5">
                            <div
                              className={`w-full rounded-sm transition-all duration-300 ${barColor}`}
                              style={{ height: `${heightPct}%` }}
                            />
                          </div>
                          <span className="font-mono text-[10px] text-slate-400">
                            {val === 0 ? 'ERR' : `${val}`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
                      <Users className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        Employee Management — Live CRUD Console
                      </h4>
                      <p className="font-mono text-[11px] text-slate-400">
                        Interactive SQLite/Flask REST simulation · Search, filter & mutate records
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300">
                    <Database className="h-3.5 w-3.5 text-cyan-400" />
                    {employees.length} Records
                  </span>
                </div>

                {/* Search + Department Filter */}
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name, ID, or role..."
                      className="w-full rounded-lg border border-white/10 bg-[#06080C] py-2 pr-3 pl-9 text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(['All', 'AI & Data', 'Backend', 'Operations'] as const).map((dept) => (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setDeptFilter(dept)}
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                          deptFilter === dept
                            ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                            : 'bg-white/[0.03] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Add Form with validation */}
                <form
                  onSubmit={handleAddEmployee}
                  className="mt-4 grid gap-2 rounded-xl border border-white/8 bg-[#06080C] p-3 sm:grid-cols-12"
                >
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Employee name"
                    className="rounded-lg border border-white/10 bg-[#0B0F17] px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none sm:col-span-4"
                  />
                  <input
                    type="text"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    placeholder="Role title"
                    className="rounded-lg border border-white/10 bg-[#0B0F17] px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none sm:col-span-3"
                  />
                  <select
                    value={newDept}
                    onChange={(e) =>
                      setNewDept(e.target.value as 'AI & Data' | 'Backend' | 'Operations')
                    }
                    className="rounded-lg border border-white/10 bg-[#0B0F17] px-2.5 py-1.5 text-xs text-slate-200 focus:border-emerald-500/50 focus:outline-none sm:col-span-3"
                  >
                    <option value="Backend">Backend</option>
                    <option value="AI & Data">AI & Data</option>
                    <option value="Operations">Operations</option>
                  </select>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400 sm:col-span-2"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                  {formError && (
                    <p className="font-mono text-[11px] text-rose-400 sm:col-span-12">
                      {formError}
                    </p>
                  )}
                </form>

                {/* Employee Table */}
                <div className="mt-4 max-h-56 overflow-y-auto rounded-xl border border-white/8">
                  <table className="w-full text-left text-xs">
                    <thead className="sticky top-0 bg-[#0D121B] font-mono text-[11px] text-slate-400">
                      <tr>
                        <th className="px-3 py-2.5">ID</th>
                        <th className="px-3 py-2.5">Name / Role</th>
                        <th className="px-3 py-2.5">Dept</th>
                        <th className="px-3 py-2.5">Status</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/6 bg-[#07090D]">
                      {filteredEmployees.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-3 py-6 text-center text-slate-400">
                            No matching employee records found.
                          </td>
                        </tr>
                      ) : (
                        filteredEmployees.map((emp) => (
                          <tr key={emp.id} className="hover:bg-white/[0.02]">
                            <td className="px-3 py-2.5 font-mono text-slate-400">{emp.id}</td>
                            <td className="px-3 py-2.5">
                              <p className="font-medium text-white">{emp.name}</p>
                              <p className="text-[11px] text-slate-400">{emp.role}</p>
                            </td>
                            <td className="px-3 py-2.5 text-slate-300">{emp.department}</td>
                            <td className="px-3 py-2.5">
                              <button
                                type="button"
                                onClick={() => handleToggleEmployeeStatus(emp.id)}
                                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                                  emp.status === 'Active'
                                    ? 'bg-emerald-500/15 text-emerald-300'
                                    : 'bg-amber-500/15 text-amber-300'
                                }`}
                                title="Click to toggle status (PUT)"
                              >
                                {emp.status}
                              </button>
                            </td>
                            <td className="px-3 py-2.5 text-right">
                              <button
                                type="button"
                                onClick={() => handleDeleteEmployee(emp.id)}
                                className="rounded p-1 text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
                                aria-label={`Delete ${emp.name}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Live REST Request Log */}
                <div className="mt-3 rounded-xl border border-white/8 bg-[#06080C] px-3 py-2.5 font-mono text-[11px] text-slate-400">
                  <span className="text-emerald-400">REST API Log:</span> {apiLogs[0]}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
