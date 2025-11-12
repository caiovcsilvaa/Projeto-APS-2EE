import { FanGroupEntity } from '@/types/fans-group';
import { AutoCompleteCompleteEvent } from '@uigovpe/components';
import { useState } from 'react';
import { fansGroupsMock } from '../../mocks/fans-groups.mock';
import { AssociateFansGroupSearchProps } from './associate-fans-group-search';

export const useAssociateFansGroupSearch = ({ ...props }: AssociateFansGroupSearchProps) => {
  const suggestions = fansGroupsMock;

  const [value, setValue] = useState('');

  const [filteredSuggestions, setFilteredSuggestions] = useState<FanGroupEntity[]>(
    suggestions ?? []
  );

  const searchFansGroup = (event: AutoCompleteCompleteEvent) => {
    setTimeout(() => {
      const query = (event.query ?? '').toLowerCase();
      const result = !query.length
        ? [...suggestions]
        : suggestions.filter((group) =>
            group.name.toLowerCase().startsWith(query.trim().toLowerCase())
          );
      setFilteredSuggestions(result);
    }, 250);
  };

  const handleSearch = (item: FanGroupEntity) => {
    props.onSearch?.(item);
    setTimeout(() => {
      setValue('');
    }, 0);
  };

  const isFanGroupEntity = (value: unknown): value is FanGroupEntity => {
    return (
      value instanceof Object &&
      'name' in value &&
      'cnpj' in value &&
      'contact' in value &&
      'acronym' in value &&
      'id' in value
    );
  };

  return {
    isFanGroupEntity,
    handleSearch,
    searchFansGroup,
    filteredSuggestions,
    setFilteredSuggestions,
    value,
    setValue,
  };
};
