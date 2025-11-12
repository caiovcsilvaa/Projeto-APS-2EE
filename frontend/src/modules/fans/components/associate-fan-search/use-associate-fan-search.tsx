import { AutoCompleteCompleteEvent } from '@uigovpe/components';
import { useState } from 'react';
import { fansMock } from '../../mocks/fans.mock';
import { FansSchema } from '../../schemas';
import { AssociateFanSearchProps } from './associate-fan-search';

export const useAssociateFanSearch = ({ ...props }: AssociateFanSearchProps) => {
  const suggestions = fansMock.map((i) => i as FansSchema);

  const [value, setValue] = useState('');

  const [filteredSuggestions, setFilteredSuggestions] = useState<FansSchema[]>(suggestions ?? []);

  const searchRepresentative = (event: AutoCompleteCompleteEvent) => {
    setTimeout(() => {
      const query = (event.query ?? '').toLowerCase();
      const result = !query.length
        ? [...suggestions]
        : suggestions.filter((fan) =>
            fan.name.toLowerCase().startsWith(query.trim().toLowerCase())
          );
      setFilteredSuggestions(result);
    }, 250);
  };

  const handleSearch = (item: FansSchema) => {
    props.onSearch?.(item);
    setTimeout(() => {
      setValue('');
    }, 0);
  };

  const isFansSchema = (value: unknown): value is FansSchema => {
    return (
      value instanceof Object &&
      'name' in value &&
      'cpf' in value &&
      'email' in value &&
      'phone' in value &&
      'role' in value
    );
  };

  return {
    isFansSchema,
    handleSearch,
    searchRepresentative,
    filteredSuggestions,
    setFilteredSuggestions,
    value,
    setValue,
  };
};
