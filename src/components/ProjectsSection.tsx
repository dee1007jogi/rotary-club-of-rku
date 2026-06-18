import React, { useState, useMemo } from 'react';
import { PROJECTS_DATA } from '../data';
import { Search, Lightbulb, Compass, Filter, Sparkles, CheckCircle } from 'lucide-react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';

export default function ProjectsSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ongoing' | 'completed'>('all');

  const categories = ['All', 'Education', 'Clean Water', 'Health', 'Environment', 'Local Economy'];

  // Filter projects dynamically
  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            project.impactText.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchTerm, selectedCategory, statusFilter]);

  return (
    <div id="projects-listing-section" className="space-y-0 text-slate-850 dark:text-slate-100 animate-fade-in">
      
      {/* Full-width premium Page Hero */}
      <PageHero
        title="Projects & Partnerships"
        badge="Active Campaigns"
        description="Discover our sustainable, high-impact campaigns in Rajkot. We deploy funding and hands-on professional service to create positive community outcomes."
        iconName="Compass"
      />

      <div className="bg-white dark:bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="space-y-12">

          {/* Control panel: Search, Categories, Status toggles */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-6 rounded-3xl space-y-4">
            
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              
              {/* Keyword Search field */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  id="project-search-input"
                  type="text"
                  placeholder="Search past or ongoing projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl pl-11 pr-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none text-slate-800 dark:text-white"
                />
              </div>

              {/* Status Buttons tabbed menu */}
              <div className="flex bg-slate-200/60 dark:bg-slate-950/80 p-1 rounded-xl w-full md:w-auto">
                {(['all', 'ongoing', 'completed'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`flex-1 md:flex-initial px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                      statusFilter === status
                        ? 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

            </div>

            {/* Categories Pills horizontal row */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-50 border-blue-300 text-blue-700 dark:bg-blue-950 dark:border-blue-900 dark:text-blue-400'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Grid listing */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  id={`project-${project.id}`}
                  className="bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Thumbnail with status badge */}
                  <div className="relative h-48 overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    
                    {/* Status Float Badge */}
                    <span className={`absolute top-4 right-4 text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-full font-bold shadow-md ${
                      project.status === 'ongoing'
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-emerald-500 text-white'
                    }`}>
                      {project.status === 'ongoing' ? '● Active Campaign' : '✓ Completed'}
                    </span>

                    {/* Category tag */}
                    <span className="absolute bottom-4 left-4 text-xs font-mono font-bold bg-slate-900/80 text-amber-400 px-3 py-1 rounded-lg backdrop-blur-sm border border-slate-700">
                      {project.category}
                    </span>
                  </div>

                  {/* Text Block content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-bold text-slate-400">Rotary Term {project.year}</span>
                      <h3 className="font-sans text-lg font-extrabold text-slate-950 dark:text-white tracking-tight leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Impact Highlight Card */}
                    <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold font-mono">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>IMPACT REPORT</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-normal mt-1">
                        {project.impactText}
                      </p>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/40 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
              <Compass className="h-10 w-10 text-slate-400 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">No projects match your current filters.</p>
              <button
                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setStatusFilter('all'); }}
                className="text-xs text-blue-700 dark:text-blue-400 hover:underline mt-2 font-mono font-bold"
              >
                Clear Search & Filters
              </button>
            </div>
          )}

          </RevealSection>
        </div>
      </div>
    </div>
  );
}
