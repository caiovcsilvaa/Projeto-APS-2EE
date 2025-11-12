export const BackgroundWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="!p-4 lg:!px-8 w-full bg-surface-secondary-softest">
      <div className="max-w-[500px] !mx-auto !w-full !space-y-6">{children}</div>
    </div>
  );
};
