import { Typography } from '@uigovpe/components';

type GroupFormWrapperProps = {
  children: React.ReactNode;
  title: string;
};

export const GroupFormWrapper = ({ children, title }: GroupFormWrapperProps) => {
  return (
    <div className="!space-y-6">
      <div className="flex items-center gap-2">
        <div className="w-2 h-6 rounded-3xl bg-feedback-success-soft"></div>
        <Typography variant="h4" fontWeight="bold">
          {title}
        </Typography>
      </div>

      <div className="!p-8 !border !border-outline-default rounded-xl !space-y-6 bg-white">
        {children}
      </div>
    </div>
  );
};
