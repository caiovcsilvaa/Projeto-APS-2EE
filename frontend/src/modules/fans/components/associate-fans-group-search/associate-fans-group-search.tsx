import { PrimaryCard } from '@/components/primary-card';
import { cn } from '@/lib/cn';
import { FanGroupEntity } from '@/types/fans-group';
import { Icon, Search, SearchProps } from '@uigovpe/components';
import { useAssociateFansGroupSearch } from './use-associate-fans-group-search';

export type AssociateFansGroupSearchProps = SearchProps & {
  selectedItems?: FanGroupEntity[];
  onRemove?: (item: FanGroupEntity) => void;
};

export const AssociateFansGroupSearch = ({
  selectedItems,
  onRemove,
  ...props
}: AssociateFansGroupSearchProps) => {
  const { value, setValue, handleSearch, isFanGroupEntity, filteredSuggestions, searchFansGroup } =
    useAssociateFansGroupSearch({ ...props, selectedItems, onRemove });

  return (
    <div className="w-full !space-y-2">
      <Search
        {...props}
        field="name"
        value={value}
        onChange={(e) => setValue(e.value)}
        onSelect={(e) => {
          if (isFanGroupEntity(e.value)) {
            handleSearch(e.value as FanGroupEntity);
          }
        }}
        onSearch={(e) => {
          if (isFanGroupEntity(e)) {
            handleSearch(e as FanGroupEntity);
          }
        }}
        suggestions={filteredSuggestions}
        completeMethod={searchFansGroup}
        itemTemplate={(item, index) => {
          const isFirst = index === 0;
          const isLast = index === (props.suggestions?.length ?? 0) - 1;
          const isSingle = (props.suggestions?.length ?? 0) === 1;

          return (
            <PrimaryCard
              name={item.name}
              cnpj={item.cnpj}
              phone={item.contact}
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
            <div key={item.id + index} className="flex items-center w-full">
              <PrimaryCard
                name={item.name}
                cnpj={item.cnpj}
                phone={item.contact}
                className="flex-1"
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
