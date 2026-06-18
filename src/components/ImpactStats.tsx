import React from 'react';
import { Users, ShieldAlert, HeartHandshake, Award } from 'lucide-react';

export default function ImpactStats() {
  const stats = [
    {
      id: 'stat-1',
      metric: '1.4M+',
      label: 'Members Worldwide',
      description: 'A global network of neighbors, friends, and problem-solvers.',
      icon: Users,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-950/40',
    },
    {
      id: 'stat-2',
      metric: '99.9%',
      label: 'Polio Eradication',
      description: 'Rotary and partners have reduced cases by 99.9% globally.',
      icon: ShieldAlert,
      color: 'text-rose-600 dark:text-rose-400',
      bgColor: 'bg-rose-50 dark:bg-rose-950/40',
    },
    {
      id: 'stat-3',
      metric: '100+',
      label: 'Local RKU Projects',
      description: 'Focused on health, water conservation, and digital educational tools.',
      icon: HeartHandshake,
      color: 'text-amber-500 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-950/40',
    },
    {
      id: 'stat-4',
      metric: '80G Registered',
      label: 'Certified Transparency',
      description: 'All public donations are audited and eligible for tax exemption.',
      icon: Award,
      color: 'text-emerald-500 dark:text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
    },
  ];

  return (
    <section id="impact-metrics" className="py-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-sans text-xs font-semibold tracking-widest text-blue-700 dark:text-blue-400 uppercase">
            Our Shared Footprint
          </h2>
          <p className="mt-2 text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Measuring Our Real-World Impact
          </p>
          <p className="mt-3 text-slate-500 dark:text-slate-400 text-sm md:text-base">
            Rotary transforms gifts into service projects that change lives both close to home and around the globe.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                id={stat.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className={`p-3 rounded-xl w-fit ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {stat.metric}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
                    {stat.label}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
