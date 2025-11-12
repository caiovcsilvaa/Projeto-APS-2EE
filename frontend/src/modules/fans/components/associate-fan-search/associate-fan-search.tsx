import { PrimaryCard } from '@/components/primary-card';
import { cn } from '@/lib/cn';
import { Icon, Search, SearchProps } from '@uigovpe/components';
import { FansSchema } from '../../schemas/fans-schema';
import { useAssociateFanSearch } from './use-associate-fan-search';

export type AssociateFanSearchProps = SearchProps & {
  selectedItems?: FansSchema[];
  onRemove?: (item: FansSchema) => void;
};

export const AssociateFanSearch = ({
  selectedItems,
  onRemove,
  ...props
}: AssociateFanSearchProps) => {
  const { value, setValue, handleSearch, isFansSchema, filteredSuggestions, searchRepresentative } =
    useAssociateFanSearch({ ...props, selectedItems, onRemove });

  return (
    <div className="w-full !space-y-2">
      <Search
        {...props}
        field="name"
        value={value}
        onChange={(e) => setValue(e.value)}
        onSelect={(e) => {
          if (isFansSchema(e.value)) {
            handleSearch(e.value as FansSchema);
          }
        }}
        onSearch={(e) => {
          if (isFansSchema(e)) {
            handleSearch(e as FansSchema);
          }
        }}
        suggestions={filteredSuggestions}
        completeMethod={searchRepresentative}
        itemTemplate={(item, index) => {
          const isFirst = index === 0;
          const isLast = index === (props.suggestions?.length ?? 0) - 1;
          const isSingle = (props.suggestions?.length ?? 0) === 1;

          return (
            <PrimaryCard
              name={item.name}
              image={item.image}
              cpf={item.cpf}
              email={item.email}
              phone={item.phone}
              hasButtonEffect
              className={cn({
                '!rounded-b-none': !isSingle && isFirst,
                '!border-t-0 !rounded-t-none': !isSingle && isLast,
                '!border-t-0 !rounded-none': !isSingle && !isFirst && !isLast,
              })}
            />
          );
        }}
        pt={{
          item: {
            className: '!p-0',
          },
          panel: {
            className: '!border-0 !z-[10000] !rounded-2xl',
          },
        }}
      />
      <div className="!space-y-2 w-full max-h-[40vh] overflow-y-auto">
        {selectedItems &&
          selectedItems.map((item, index) => (
            <div key={item.name + index} className="flex items-center w-full">
              <PrimaryCard
                name={item.name}
                image={item.image}
                cpf={item.cpf}
                email={item.email}
                phone={item.phone}
                className="flex-1 flex cursor-auto hover:opacity-100"
              />
              <button type="button" onClick={() => onRemove?.(item)} className="cursor-pointer">
                <Icon icon="close" className="text-surface-primary-default !px-6 !text-2xl" />
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};
