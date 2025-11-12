'use client';

import { cn } from '@/lib/cn';
import { ReactNode, useState } from 'react';

export interface Tab {
  label: string;
  value: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export const Tabs = ({ tabs, defaultTab, onChange, className }: TabsProps) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.value);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    onChange?.(value);
  };

  const activeTabContent = tabs.find((tab) => tab.value === activeTab)?.content;

  return (
    <div className={cn('w-full', className)}>
      {/* Tab Headers */}
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => handleTabChange(tab.value)}
            className={cn(
              '!px-4 !py-2 transition-all relative',
              '!hover:text-text-link cursor-pointer !border-b-2',
              activeTab === tab.value
                ? '!text-text-link !border-text-link !font-bold'
                : '!text-text-subdued !border-transparent'
            )}
            type="button"
          >
            {tab.label}
            {activeTab === tab.value && (
              <div className="!absolute !bottom-0 !left-0 !right-0 !h-0.5 !bg-surface-link-default" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="!pt-4">{activeTabContent}</div>
    </div>
  );
};
