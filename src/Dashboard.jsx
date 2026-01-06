import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard,
    Truck,
    HardHat,
    ShieldAlert,
    Settings,
    Bell,
    Plus,
    Search,
    Menu,
    X,
    ChevronDown,
    Clock,
    ThumbsUp,
    FileCheck,
    AlertTriangle,
    ArrowUpRight,
    ArrowDownRight,
    Calendar,
    CheckCircle2,
    Box,
    Activity
} from 'lucide-react';

/**
 * SHARED COMPONENTS
 */

// Card Component
const Card = ({ children, className = "" }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 p-6 ${className}`}>
        {children}
    </div>
);

// Badge Component
const Badge = ({ status, text }) => {
    const colors = {
        success: "bg-emerald-100 text-emerald-800",
        warning: "bg-amber-100 text-amber-800",
        danger: "bg-rose-100 text-rose-800",
        neutral: "bg-slate-100 text-slate-800",
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[status] || colors.neutral}`}>
            {text}
        </span>
    );
};

// Metric Card Component
const MetricCard = ({ title, value, target, trend, trendValue, icon: Icon, status = "neutral", onClick }) => {
    const statusColors = {
        success: "text-emerald-600",
        warning: "text-amber-500",
        danger: "text-rose-600 cursor-pointer hover:opacity-80",
        neutral: "text-slate-600",
    };

    const trendColors = {
        up: "text-emerald-600",
        down: "text-rose-600",
        neutral: "text-slate-400",
    };

    return (
        <Card className={`relative flex flex-col justify-between h-full ${status === 'danger' ? 'ring-2 ring-rose-100' : ''}`} >
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-slate-50 rounded-lg">
                    <Icon className="w-5 h-5 text-slate-500" />
                </div>
                {status === 'danger' && (
                    <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                    </span>
                )}
            </div>

            <div onClick={status === 'danger' ? onClick : undefined} className={status === 'danger' ? 'cursor-pointer group' : ''}>
                <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
                <div className={`text-2xl font-bold ${statusColors[status]}`}>
                    {value}
                    {status === 'danger' && <span className="text-xs ml-2 text-rose-500 font-normal underline group-hover:text-rose-700">(Create CAR)</span>}
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1">
                    {trend === 'up' && <ArrowUpRight className={`w-3 h-3 ${trendColors.up}`} />}
                    {trend === 'down' && <ArrowDownRight className={`w-3 h-3 ${trendColors.down}`} />}
                    <span className={trendColors[trend]}>{trendValue}</span>
                    <span className="text-slate-400">vs last week</span>
                </div>
                <div className="text-slate-400">Target: {target}</div>
            </div>
        </Card>
    );
};

// Progress Bar Component
const ProgressBar = ({ label, value, max, target, unit = "", status = "neutral" }) => {
    const percentage = Math.min((value / max) * 100, 100);

    const barColors = {
        success: "bg-emerald-500",
        warning: "bg-amber-400",
        danger: "bg-rose-500",
        neutral: "bg-indigo-500"
    };

    return (
        <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-slate-700">{label}</span>
                <span className="text-sm font-bold text-slate-900">{value}{unit} <span className="text-xs text-slate-400 font-normal">/ Target: {target}{unit}</span></span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div
                    className={`h-2.5 rounded-full transition-all duration-500 ${barColors[status]}`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

/**
 * MODALS
 */

// Corrective Action Request (CAR) Modal
const CarModal = ({ isOpen, onClose, metric }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="bg-rose-50 px-6 py-4 border-b border-rose-100 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-rose-600" />
                        <h2 className="text-lg font-bold text-rose-900">Corrective Action Request (CAR)</h2>
                    </div>
                    <button onClick={onClose} className="text-rose-400 hover:text-rose-600"><X className="w-5 h-5" /></button>
                </div>

                <div className="p-6 space-y-4">
                    <div className="bg-rose-50 p-3 rounded border border-rose-100 text-sm text-rose-800">
                        <strong>Trigger:</strong> Metric "{metric?.title}" failed target ({metric?.target}). Current: {metric?.value}.
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Root Cause Analysis</label>
                        <textarea className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-200 outline-none text-sm" rows="3" placeholder="Why did this non-conformance occur?"></textarea>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Assigned To</label>
                            <select className="w-full p-2 border border-slate-300 rounded-lg text-sm">
                                <option>Navdeep (Ops Mgr)</option>
                                <option>Mohamed Salah</option>
                                <option>Abbas</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Target Resolution</label>
                            <input type="date" className="w-full p-2 border border-slate-300 rounded-lg text-sm" />
                        </div>
                    </div>
                </div>

                <div className="bg-slate-50 px-6 py-4 flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg">Cancel</button>
                    <button onClick={() => { alert('CAR #892 Created & Emailed to Ops Manager'); onClose(); }} className="px-4 py-2 bg-rose-600 text-white font-medium hover:bg-rose-700 rounded-lg">Create CAR</button>
                </div>
            </div>
        </div>
    );
};

// Incident Report Modal
const IncidentModal = ({ isOpen, onClose, onSubmit }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-indigo-900">Log New Incident</h2>
                    <button onClick={onClose} className="text-indigo-400 hover:text-indigo-600"><X className="w-5 h-5" /></button>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Incident Type</label>
                        <select className="w-full p-2 border border-slate-300 rounded-lg text-sm">
                            <option>Property Damage</option>
                            <option>Vehicle Issue</option>
                            <option>Personal Injury</option>
                            <option>Near Miss</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                        <textarea className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-200 outline-none text-sm" rows="3" placeholder="Describe what happened..."></textarea>
                    </div>

                    <div className="bg-amber-50 p-3 rounded border border-amber-100 flex gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-800">Per SOP Section 8.4, all incidents must be reported within 24 hours. Critical incidents require immediate notification to Ops Manager.</p>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-medium hover:bg-indigo-700 rounded-lg">Submit Report</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

/**
 * MAIN DASHBOARD VIEWS
 */

const ExecutiveSummary = ({ metrics, triggerCar }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Top Level Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Combined CSAT"
                    value="4.7/5.0"
                    target="≥ 4.5"
                    trend="up"
                    trendValue="+0.2"
                    icon={ThumbsUp}
                    status="success"
                />
                <MetricCard
                    title="On-Time Start Rate"
                    value="96%"
                    target="≥ 95%"
                    trend="neutral"
                    trendValue="0%"
                    icon={Clock}
                    status="success"
                />
                <MetricCard
                    title="Open Incidents"
                    value={metrics.openIncidents}
                    target="0"
                    trend="down"
                    trendValue="-1"
                    icon={ShieldAlert}
                    status={metrics.openIncidents > 0 ? "danger" : "success"}
                    onClick={() => triggerCar({ title: "Open Incidents", value: metrics.openIncidents, target: "0" })}
                />
                <MetricCard
                    title="Inventory Accuracy"
                    value="99.9%"
                    target="≥ 99.9%"
                    trend="up"
                    trendValue="+0.4%"
                    icon={CheckCircle2}
                    status="success"
                />
            </div>

            {/* Main Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity Feed */}
                <Card className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-slate-800">Recent Operations Activity</h2>
                        <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All</button>
                    </div>
                    <div className="space-y-4">
                        {[
                            { id: 'NPM-25-123', type: 'Move', status: 'Completed', client: 'John Doe', time: '2 hours ago', icon: Truck, color: 'bg-blue-100 text-blue-600' },
                            { id: 'CTP-25-089', type: 'Restoration', status: 'In Progress', client: 'State Farm Claim #992', time: '4 hours ago', icon: HardHat, color: 'bg-orange-100 text-orange-600' },
                            { id: 'NPM-25-125', type: 'Move', status: 'Scheduled', client: 'Sarah Smith', time: 'Tomorrow, 9:00 AM', icon: Calendar, color: 'bg-slate-100 text-slate-600' },
                            { id: 'QC-Audit', type: 'Inspection', status: 'Passed', client: 'Warehouse Bay 3', time: 'Yesterday', icon: FileCheck, color: 'bg-emerald-100 text-emerald-600' },
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center p-3 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100">
                                <div className={`p-2 rounded-lg mr-4 ${item.color}`}>
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between">
                                        <h4 className="font-medium text-slate-800">{item.client}</h4>
                                        <span className="text-xs text-slate-500">{item.time}</span>
                                    </div>
                                    <div className="flex justify-between mt-1">
                                        <span className="text-sm text-slate-500">{item.type} • {item.id}</span>
                                        <Badge status={item.status === 'Completed' || item.status === 'Passed' ? 'success' : item.status === 'In Progress' ? 'warning' : 'neutral'} text={item.status} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Quick Actions & Alerts */}
                <div className="space-y-6">
                    <Card className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-none">
                        <h3 className="font-bold text-lg mb-2">Quick Actions</h3>
                        <div className="space-y-2">
                            <button className="w-full bg-white/10 hover:bg-white/20 text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center transition-colors">
                                <Plus className="w-4 h-4 mr-2" /> New Booking (NPM)
                            </button>
                            <button className="w-full bg-white/10 hover:bg-white/20 text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center transition-colors">
                                <Plus className="w-4 h-4 mr-2" /> New Claim (Contech)
                            </button>
                            <button className="w-full bg-white/10 hover:bg-white/20 text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center transition-colors">
                                <FileCheck className="w-4 h-4 mr-2" /> Submit Daily Log
                            </button>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="font-bold text-slate-800 mb-4">Pending Approvals</h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm p-2 bg-slate-50 rounded">
                                <span>Estimate #4402 (Large Loss)</span>
                                <button className="text-indigo-600 font-medium hover:underline">Review</button>
                            </div>
                            <div className="flex items-center justify-between text-sm p-2 bg-slate-50 rounded">
                                <span>Supply Request: NPM Warehouse</span>
                                <button className="text-indigo-600 font-medium hover:underline">Approve</button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const NpmOperations = ({ triggerCar }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <Truck className="w-6 h-6 text-indigo-600" />
                    No Problem Movers Ops
                </h2>
                <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">SOP Reference: Section 3.3</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Sales Performance */}
                <Card className="col-span-1">
                    <h3 className="font-bold text-slate-700 mb-6 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-emerald-500" /> Sales & Booking
                    </h3>
                    <div className="space-y-6">
                        <MetricCard
                            title="Inquiry Response Time"
                            value="1h 45m"
                            target="< 2h"
                            trend="up"
                            trendValue="-15m"
                            icon={Clock}
                            status="success"
                        />
                        <MetricCard
                            title="Quote Turnaround"
                            value="1h 15m"
                            target="< 2h"
                            trend="up"
                            trendValue="-10m"
                            icon={FileCheck}
                            status="success"
                        />
                    </div>
                </Card>

                {/* Field Execution */}
                <Card className="lg:col-span-2">
                    <h3 className="font-bold text-slate-700 mb-6 flex items-center gap-2">
                        <Box className="w-5 h-5 text-indigo-500" /> Field Execution Metrics
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <MetricCard
                            title="Damage-Free Completion Rate"
                            value="99%"
                            target="≥ 98%"
                            trend="neutral"
                            trendValue="0%"
                            icon={ShieldAlert}
                            status="success"
                        />
                        <MetricCard
                            title="Inventory Accuracy (Bingo Sheet)"
                            value="98.2%"
                            target="≥ 99.9%"
                            trend="down"
                            trendValue="-1.7%"
                            icon={CheckCircle2}
                            status="danger"
                            onClick={() => triggerCar({ title: "Inventory Accuracy", value: "98.2%", target: "≥ 99.9%" })}
                        />
                    </div>

                    <div className="border-t border-slate-100 pt-6">
                        <h4 className="text-sm font-medium text-slate-500 mb-4">Truck Utilization (Today)</h4>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5, 6].map((truck) => (
                                <div key={truck} className={`flex-1 h-24 rounded-lg flex flex-col items-center justify-center border-2 ${truck === 6 ? 'border-dashed border-slate-300 bg-slate-50 text-slate-400' : 'border-indigo-100 bg-indigo-50 text-indigo-700'}`}>
                                    <Truck className="w-6 h-6 mb-1" />
                                    <span className="text-xs font-bold">Truck {truck}</span>
                                    <span className="text-[10px] uppercase">{truck === 6 ? 'Maintenance' : 'Active'}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

const ContechOperations = ({ triggerCar }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <HardHat className="w-6 h-6 text-orange-600" />
                    Contech Pros Ops
                </h2>
                <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">SOP Reference: Section 7.3</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Claims Funnel */}
                <Card>
                    <h3 className="font-bold text-slate-700 mb-6">Claims & Estimation</h3>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Claims Received</span>
                                <span className="font-bold">12</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full"><div className="w-full h-full bg-indigo-500 rounded-full"></div></div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Scoped & Quoted</span>
                                <span className="font-bold">10</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full"><div className="w-5/6 h-full bg-indigo-400 rounded-full"></div></div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Approved (Starts)</span>
                                <span className="font-bold">9</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full"><div className="w-3/4 h-full bg-emerald-500 rounded-full"></div></div>
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                            <MetricCard
                                title="Time to Quote"
                                value="18h"
                                target="< 24h"
                                trend="up"
                                trendValue="-2h"
                                icon={Clock}
                                status="success"
                            />
                        </div>
                    </div>
                </Card>

                {/* Restoration Timelines */}
                <Card className="lg:col-span-2">
                    <h3 className="font-bold text-slate-700 mb-6">Restoration Turnaround Tracker</h3>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-slate-800 mb-4">Active Job Performance</h4>

                            <ProgressBar
                                label="Small Jobs (Avg)"
                                value={0.8}
                                max={2}
                                target="1 Day"
                                unit=" Days"
                                status="success"
                            />

                            <ProgressBar
                                label="Medium Jobs (Avg)"
                                value={9}
                                max={12}
                                target="10 Days"
                                unit=" Days"
                                status="success"
                            />

                            <div onClick={() => triggerCar({ title: "Large Job Turnaround", value: "32 Days", target: "≤ 30 Days" })} className="group cursor-pointer">
                                <ProgressBar
                                    label="Large Jobs (Avg)"
                                    value={32}
                                    max={40}
                                    target="30 Days"
                                    unit=" Days"
                                    status="danger"
                                />
                                <p className="text-xs text-rose-500 text-right mt-1 opacity-0 group-hover:opacity-100 transition-opacity">Click to create CAR for delay</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <MetricCard
                                title="Doc Completion Rate"
                                value="100%"
                                target="100%"
                                trend="neutral"
                                trendValue="0%"
                                icon={FileCheck}
                                status="success"
                            />
                            <MetricCard
                                title="Manpower Efficiency"
                                value="92%"
                                target="Within Std"
                                trend="down"
                                trendValue="-3%"
                                icon={Activity}
                                status="warning"
                            />
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

const SafetyView = ({ metrics, onSubmitIncident }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <ShieldAlert className="w-6 h-6 text-rose-600" />
                    Safety & Compliance (Shared)
                </h2>
                <button onClick={onSubmitIncident} className="bg-rose-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-rose-700 transition-colors flex items-center">
                    <Plus className="w-4 h-4 mr-2" /> Log Incident
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MetricCard
                    title="Days Since Incident"
                    value="42"
                    target="N/A"
                    trend="up"
                    trendValue="+1"
                    icon={Calendar}
                    status="success"
                />
                <MetricCard
                    title="Safety Briefing Compliance"
                    value="100%"
                    target="100%"
                    trend="neutral"
                    trendValue="0%"
                    icon={FileCheck}
                    status="success"
                />
                <MetricCard
                    title="Non-Conformance Rate"
                    value="0.5%"
                    target="< 1%"
                    trend="down"
                    trendValue="-0.1%"
                    icon={AlertTriangle}
                    status="success"
                />
            </div>

            <Card>
                <h3 className="font-bold text-slate-700 mb-4">Incident Log</h3>
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="p-3 rounded-tl-lg">ID</th>
                            <th className="p-3">Date</th>
                            <th className="p-3">Type</th>
                            <th className="p-3">Description</th>
                            <th className="p-3">Status</th>
                            <th className="p-3 rounded-tr-lg">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <tr>
                            <td className="p-3 font-medium">INC-25-001</td>
                            <td className="p-3">2025-11-15</td>
                            <td className="p-3"><Badge status="warning" text="Vehicle" /></td>
                            <td className="p-3 text-slate-600">Tailgate hydraulic leak on Truck 3</td>
                            <td className="p-3"><span className="text-emerald-600 font-medium">Closed</span></td>
                            <td className="p-3"><button className="text-indigo-600 hover:underline">View</button></td>
                        </tr>
                        {/* Mocking the newly created incidents would go here in a real app */}
                    </tbody>
                </table>
            </Card>
        </div>
    );
};

/**
 * MAIN APP CONTAINER
 */

export default function DashboardApp() {
    const [activeTab, setActiveTab] = useState('executive');
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [showCarModal, setShowCarModal] = useState(false);
    const [showIncidentModal, setShowIncidentModal] = useState(false);
    const [selectedMetric, setSelectedMetric] = useState(null);

    // App State
    const [metrics, setMetrics] = useState({
        openIncidents: 1,
        lastIncidentDate: '2025-12-10'
    });

    const handleTriggerCar = (metric) => {
        setSelectedMetric(metric);
        setShowCarModal(true);
    };

    const handleIncidentSubmit = () => {
        setMetrics(prev => ({ ...prev, openIncidents: prev.openIncidents + 1 }));
        setShowIncidentModal(false);
        alert('Incident Logged Successfully. Dashboard Counters Updated.');
    };

    const NavItem = ({ id, label, icon: Icon }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === id
                    ? 'bg-indigo-50 text-indigo-700 font-medium border-r-4 border-indigo-600'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
        >
            <Icon className={`w-5 h-5 ${activeTab === id ? 'text-indigo-600' : 'text-slate-400'}`} />
            {isSidebarOpen && <span>{label}</span>}
        </button>
    );

    return (
        <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">

            {/* Sidebar */}
            <aside className={`bg-white border-r border-slate-200 transition-all duration-300 flex flex-col z-20 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
                <div className="h-16 flex items-center px-6 border-b border-slate-100">
                    <div className="flex items-center gap-2 font-bold text-xl text-indigo-900">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                            <Truck className="w-5 h-5" />
                        </div>
                        {isSidebarOpen && <span>Ops<span className="text-indigo-600">Dash</span></span>}
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <NavItem id="executive" label="Executive Summary" icon={LayoutDashboard} />
                    <div className="pt-4 pb-2 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {isSidebarOpen ? 'Departments' : 'Depts'}
                    </div>
                    <NavItem id="npm" label="NPM Operations" icon={Truck} />
                    <NavItem id="contech" label="Contech Pros" icon={HardHat} />
                    <NavItem id="safety" label="Safety & QC" icon={ShieldAlert} />
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <button className="flex items-center space-x-3 text-slate-500 hover:text-slate-800 px-4 py-2 w-full">
                        <Settings className="w-5 h-5" />
                        {isSidebarOpen && <span>Settings</span>}
                    </button>

                    <div className={`mt-4 flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl ${!isSidebarOpen && 'justify-center px-0'}`}>
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">NS</div>
                        {isSidebarOpen && (
                            <div className="overflow-hidden">
                                <p className="text-sm font-medium text-slate-700 truncate">Navdeep S.</p>
                                <p className="text-xs text-slate-400 truncate">Ops Manager</p>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                {/* Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
                            <Menu className="w-5 h-5" />
                        </button>
                        <div className="relative hidden md:block">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input type="text" placeholder="Search jobs, claims, or KPIs..." className="pl-9 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300 rounded-lg text-sm w-64 transition-all outline-none" />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center bg-slate-100 rounded-lg p-1">
                            <button className="px-3 py-1 bg-white shadow-sm rounded-md text-xs font-medium text-slate-700">Today</button>
                            <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-700">Week</button>
                            <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-700">Month</button>
                        </div>
                        <button className="relative p-2 hover:bg-slate-100 rounded-lg text-slate-500">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                        </button>
                    </div>
                </header>

                {/* Scrollable Dashboard Area */}
                <div className="flex-1 overflow-auto p-6 scroll-smooth">
                    <div className="max-w-7xl mx-auto">
                        {activeTab === 'executive' && <ExecutiveSummary metrics={metrics} triggerCar={handleTriggerCar} />}
                        {activeTab === 'npm' && <NpmOperations triggerCar={handleTriggerCar} />}
                        {activeTab === 'contech' && <ContechOperations triggerCar={handleTriggerCar} />}
                        {activeTab === 'safety' && <SafetyView metrics={metrics} onSubmitIncident={() => setShowIncidentModal(true)} />}
                    </div>
                </div>
            </main>

            {/* Modals */}
            <CarModal isOpen={showCarModal} onClose={() => setShowCarModal(false)} metric={selectedMetric} />
            <IncidentModal isOpen={showIncidentModal} onClose={() => setShowIncidentModal(false)} onSubmit={handleIncidentSubmit} />

        </div>
    );
}
